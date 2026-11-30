<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { formatBytes, formatDateTime, unwrapResponse } from '../utils'

const props = defineProps({
  api: { type: Object, default: () => ({}) },
  pluginId: { type: String, default: 'BrushFlow' },
})

const pluginBase = computed(() => `plugin/${props.pluginId || 'BrushFlow'}`)
const loading = ref(false)
const error = ref('')
const items = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(50)
const statusFilter = ref('')
const siteFilter = ref('')
const resolutionFilter = ref('')
const keyword = ref('')
const counts = ref({ all: 0, done: 0, copying: 0, review: 0, retry: 0, today: 0 })
const options = ref({ sites: [], resolutions: [] })
const autoRefresh = ref(true)
const detailOpen = ref(false)
const current = ref(null)
let timer

const statusChoices = [
  { title: '全部', value: '' },
  { title: '已上传', value: 'done' },
  { title: '上传中', value: 'copying' },
  { title: '被拒', value: 'review' },
  { title: '重试中', value: 'retry' },
]
const headers = [
  { title: '时间', key: 'created_at', sortable: false, width: 140 },
  { title: '状态', key: 'status', sortable: false, width: 90 },
  { title: '影片 / 种子', key: 'name', sortable: false },
  { title: '站点', key: 'site', sortable: false, width: 90 },
  { title: '分辨率', key: 'resolution', sortable: false, width: 90 },
  { title: '大小', key: 'size', sortable: false, width: 100 },
  { title: '原因 / 目标', key: 'reason', sortable: false },
  { title: '操作', key: 'actions', sortable: false, width: 130 },
]

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)))

function statusText(status) {
  return { done: '已上传', copying: '上传中', planned: '待上传', uploading: '上传中', retry: '重试中', review: '已拒绝' }[status] || status || '-'
}
function statusColor(status) {
  return { done: 'success', copying: 'info', planned: 'info', uploading: 'info', retry: 'warning', review: 'secondary' }[status] || 'secondary'
}

async function loadLedger() {
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(page.value), page_size: String(pageSize.value) })
    if (statusFilter.value) params.set('status', statusFilter.value)
    if (siteFilter.value) params.set('site', siteFilter.value)
    if (resolutionFilter.value) params.set('resolution', resolutionFilter.value)
    if (keyword.value.trim()) params.set('keyword', keyword.value.trim())
    const data = unwrapResponse(await props.api.get(`${pluginBase.value}/upload/ledger?${params.toString()}`))
    items.value = data?.items || []
    total.value = Number(data?.total || 0)
    counts.value = data?.counts || counts.value
    options.value = data?.options || { sites: [], resolutions: [] }
  } catch (err) {
    error.value = err?.message || String(err || '加载直传台账失败')
  } finally {
    loading.value = false
  }
}

function applyFilters() {
  page.value = 1
  loadLedger()
}

function openDetail(item) {
  current.value = item
  detailOpen.value = true
}

async function retry(item) {
  if (!item?.hash) return
  try {
    unwrapResponse(await props.api.post(`${pluginBase.value}/upload/retry`, { hash: item.hash }))
    detailOpen.value = false
    await loadLedger()
  } catch (err) {
    error.value = err?.message || String(err || '重试失败')
  }
}

onMounted(async () => {
  await loadLedger()
  timer = window.setInterval(() => {
    if (autoRefresh.value && document.visibilityState === 'visible' && !loading.value) loadLedger()
  }, 30000)
})
onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})
</script>

<template>
  <div class="ledger-page">
    <header class="ledger-head">
      <div class="ledger-head__identity">
        <VIcon icon="mdi-clipboard-text-clock-outline" color="primary" size="30" />
        <div>
          <h1>直传台账</h1>
          <p>刷流 → 预筛 → 精判 → CD2 上传 115 的完整流水</p>
        </div>
      </div>
      <div class="ledger-head__actions">
        <VSwitch v-model="autoRefresh" label="自动刷新" density="compact" hide-details inset />
        <VBtn icon="mdi-refresh" variant="text" :loading="loading" @click="loadLedger" />
      </div>
    </header>

    <div class="ledger-stats">
      <VSheet class="ledger-stat app-surface-static"><span>今日新增</span><strong>{{ counts.today || 0 }}</strong></VSheet>
      <VSheet class="ledger-stat app-surface-static"><span>已上传 115</span><strong>{{ counts.done || 0 }}</strong></VSheet>
      <VSheet class="ledger-stat app-surface-static"><span>上传中</span><strong>{{ counts.copying || 0 }}</strong></VSheet>
      <VSheet class="ledger-stat app-surface-static"><span>已拒绝</span><strong>{{ counts.review || 0 }}</strong></VSheet>
      <VSheet class="ledger-stat app-surface-static"><span>重试中</span><strong>{{ counts.retry || 0 }}</strong></VSheet>
      <VSheet class="ledger-stat app-surface-static"><span>台账总数</span><strong>{{ counts.all || 0 }}</strong></VSheet>
    </div>

    <VSheet class="ledger-filters app-surface-static">
      <VBtnToggle :model-value="statusFilter" mandatory density="compact" color="primary" divided @update:model-value="value => { statusFilter = value; applyFilters() }">
        <VBtn v-for="choice in statusChoices" :key="choice.value" :value="choice.value">{{ choice.title }}</VBtn>
      </VBtnToggle>
      <VSelect v-model="siteFilter" :items="options.sites" label="站点" density="compact" clearable hide-details style="max-width: 150px" @update:model-value="applyFilters" />
      <VSelect v-model="resolutionFilter" :items="options.resolutions" label="分辨率" density="compact" clearable hide-details style="max-width: 140px" @update:model-value="applyFilters" />
      <VTextField v-model="keyword" label="搜索片名 / 种子 / 原因" density="compact" hide-details clearable style="min-width: 220px" @keyup.enter="applyFilters" />
      <VBtn variant="tonal" color="primary" @click="applyFilters">筛选</VBtn>
    </VSheet>

    <VAlert v-if="error" type="error" variant="tonal" density="compact">{{ error }}</VAlert>

    <VSheet class="ledger-table-wrap app-surface-static">
      <VDataTable :headers="headers" :items="items" :loading="loading" :items-per-page="-1" hide-default-footer density="comfortable" class="ledger-table">
        <template #item.created_at="{ item }">{{ item.created_at ? formatDateTime(item.created_at * 1000) : '-' }}</template>
        <template #item.status="{ item }"><VChip size="small" :color="statusColor(item.status)" variant="tonal">{{ statusText(item.status) }}</VChip></template>
        <template #item.name="{ item }">
          <div class="ledger-name">
            <strong>{{ item.title || item.name || '未知' }}</strong>
            <span v-if="item.title && item.name !== item.title">{{ item.name }}</span>
          </div>
        </template>
        <template #item.site="{ item }">{{ item.site || '-' }}</template>
        <template #item.resolution="{ item }">{{ item.resolution || '-' }}</template>
        <template #item.size="{ item }">{{ item.size ? formatBytes(item.size) : '-' }}</template>
        <template #item.reason="{ item }">
          <div class="ledger-reason">
            <span>{{ item.reason || (item.status === 'done' ? '已上传 115' : '-') }}</span>
            <small v-if="item.target_name">{{ item.dst_dir }}/{{ item.target_name }}</small>
          </div>
        </template>
        <template #item.actions="{ item }">
          <VBtn size="small" variant="text" @click="openDetail(item)">详情</VBtn>
          <VBtn v-if="['review', 'retry'].includes(item.status)" size="small" variant="text" color="primary" @click="retry(item)">重试</VBtn>
        </template>
        <template #no-data>
          <div class="ledger-empty">暂无直传台账记录</div>
        </template>
      </VDataTable>
      <div class="ledger-pager">
        <span>共 {{ total }} 条</span>
        <VPagination v-model="page" :length="totalPages" :total-visible="7" density="comfortable" @update:model-value="loadLedger" />
      </div>
    </VSheet>

    <VDialog v-model="detailOpen" max-width="46rem">
      <VCard v-if="current" title="直传台账详情">
        <VCardText class="ledger-detail">
          <div><span>影片</span><strong>{{ current.title || current.name }}</strong></div>
          <div><span>原始种子</span><strong class="mono">{{ current.name }}</strong></div>
          <div><span>状态</span><VChip size="small" :color="statusColor(current.status)" variant="tonal" style="width: fit-content">{{ statusText(current.status) }}</VChip></div>
          <div><span>站点 / 分辨率</span><strong>{{ current.site || '-' }} / {{ current.resolution || '-' }}</strong></div>
          <div><span>大小 / 尝试次数</span><strong>{{ current.size ? formatBytes(current.size) : '-' }} / {{ current.attempts || 0 }}</strong></div>
          <div><span>拒绝原因</span><strong>{{ current.reason || '-' }}</strong></div>
          <div><span>TMDB / 年份</span><strong>{{ current.tmdb || '-' }} / {{ current.year || '-' }}</strong></div>
          <div><span>音轨判定</span><strong>{{ current.audio || '-' }}</strong></div>
          <div><span>115 目标</span><strong class="mono">{{ current.dst_dir && current.target_name ? `${current.dst_dir}/${current.target_name}` : '-' }}</strong></div>
          <div><span>hash</span><strong class="mono">{{ current.hash }}</strong></div>
        </VCardText>
        <VCardActions>
          <VSpacer />
          <VBtn variant="text" @click="detailOpen = false">关闭</VBtn>
          <VBtn v-if="['review', 'retry'].includes(current.status)" color="primary" variant="flat" @click="retry(current)">重新判定/重试</VBtn>
        </VCardActions>
      </VCard>
    </VDialog>
  </div>
</template>

<style scoped>
.ledger-page { display: flex; flex-direction: column; gap: 14px; padding: 16px; color: rgb(var(--v-theme-on-background)); min-inline-size: 0; }
.ledger-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.ledger-head__identity { display: flex; align-items: center; gap: 12px; min-inline-size: 0; }
.ledger-head__identity h1 { margin: 0; font-size: 1.35rem; font-weight: 600; }
.ledger-head__identity p { margin: 2px 0 0; color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity)); font-size: .875rem; }
.ledger-head__actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.ledger-stats { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
.ledger-stat { display: grid; gap: 2px; padding: 10px 12px; border: var(--app-surface-border); border-radius: var(--app-surface-radius); }
.ledger-stat span { color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity)); font-size: .78rem; }
.ledger-stat strong { font-size: 1.2rem; }
.ledger-filters { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 10px; border: var(--app-surface-border); border-radius: var(--app-surface-radius); }
.ledger-table-wrap { padding: 8px; border: var(--app-surface-border); border-radius: var(--app-surface-radius); overflow-x: auto; }
.ledger-table { min-inline-size: 960px; }
.ledger-name { display: grid; gap: 2px; min-inline-size: 0; }
.ledger-name strong { overflow-wrap: anywhere; }
.ledger-name span { color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity)); font-size: .75rem; overflow-wrap: anywhere; }
.ledger-reason { display: grid; gap: 2px; min-inline-size: 0; }
.ledger-reason small { color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity)); font-size: .72rem; overflow-wrap: anywhere; }
.ledger-empty { padding: 40px 0; text-align: center; color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity)); }
.ledger-pager { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 4px 2px; flex-wrap: wrap; color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity)); font-size: .82rem; }
.ledger-detail { display: grid; gap: 10px; }
.ledger-detail > div { display: grid; grid-template-columns: 8rem minmax(0, 1fr); gap: 10px; align-items: start; }
.ledger-detail span { color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity)); font-size: .82rem; }
.ledger-detail strong { font-weight: 500; overflow-wrap: anywhere; }
.ledger-detail :deep(.v-chip) { justify-self: start; }
.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .78rem; }
@media (max-width: 900px) { .ledger-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
