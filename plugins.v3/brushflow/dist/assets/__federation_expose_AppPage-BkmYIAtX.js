import { importShared } from './__federation_fn_import-JrT3xvdd.js';
import { B as BrushFlowWorkbench } from './BrushFlowWorkbench-qIScDN7L.js';
import { _ as _export_sfc, f as formatBytes, a as formatDateTime, u as unwrapResponse } from './_plugin-vue_export-helper-DhiBWyuL.js';

const {resolveComponent:_resolveComponent,createVNode:_createVNode,createElementVNode:_createElementVNode,toDisplayString:_toDisplayString,withCtx:_withCtx,renderList:_renderList,Fragment:_Fragment,openBlock:_openBlock$1,createElementBlock:_createElementBlock,createTextVNode:_createTextVNode,withKeys:_withKeys,createBlock:_createBlock$1,createCommentVNode:_createCommentVNode$1,unref:_unref} = await importShared('vue');


const _hoisted_1 = { class: "ledger-page" };
const _hoisted_2 = { class: "ledger-head" };
const _hoisted_3 = { class: "ledger-head__identity" };
const _hoisted_4 = { class: "ledger-head__actions" };
const _hoisted_5 = { class: "ledger-stats" };
const _hoisted_6 = { class: "ledger-name" };
const _hoisted_7 = { key: 0 };
const _hoisted_8 = { class: "ledger-reason" };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { class: "ledger-pager" };
const _hoisted_11 = { class: "mono" };
const _hoisted_12 = { class: "mono" };
const _hoisted_13 = { class: "mono" };

const {computed,onMounted,onUnmounted,ref} = await importShared('vue');


const _sfc_main$1 = {
  __name: 'UploadLedger',
  props: {
  api: { type: Object, default: () => ({}) },
  pluginId: { type: String, default: 'BrushFlow' },
},
  setup(__props) {

const props = __props;

const pluginBase = computed(() => `plugin/${props.pluginId || 'BrushFlow'}`);
const loading = ref(false);
const error = ref('');
const items = ref([]);
const total = ref(0);
const page = ref(1);
const pageSize = ref(50);
const statusFilter = ref('');
const siteFilter = ref('');
const resolutionFilter = ref('');
const keyword = ref('');
const counts = ref({ all: 0, done: 0, copying: 0, review: 0, retry: 0, today: 0 });
const options = ref({ sites: [], resolutions: [] });
const autoRefresh = ref(true);
const detailOpen = ref(false);
const current = ref(null);
let timer;

const statusChoices = [
  { title: '全部', value: '' },
  { title: '已上传', value: 'done' },
  { title: '上传中', value: 'copying' },
  { title: '被拒', value: 'review' },
  { title: '重试中', value: 'retry' },
];
const headers = [
  { title: '时间', key: 'created_at', sortable: false, width: 140 },
  { title: '状态', key: 'status', sortable: false, width: 90 },
  { title: '影片 / 种子', key: 'name', sortable: false },
  { title: '站点', key: 'site', sortable: false, width: 90 },
  { title: '分辨率', key: 'resolution', sortable: false, width: 90 },
  { title: '大小', key: 'size', sortable: false, width: 100 },
  { title: '原因 / 目标', key: 'reason', sortable: false },
  { title: '操作', key: 'actions', sortable: false, width: 130 },
];

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)));

function statusText(status) {
  return { done: '已上传', copying: '上传中', planned: '待上传', uploading: '上传中', retry: '重试中', review: '已拒绝' }[status] || status || '-'
}
function statusColor(status) {
  return { done: 'success', copying: 'info', planned: 'info', uploading: 'info', retry: 'warning', review: 'secondary' }[status] || 'secondary'
}

async function loadLedger() {
  loading.value = true;
  error.value = '';
  try {
    const params = new URLSearchParams({ page: String(page.value), page_size: String(pageSize.value) });
    if (statusFilter.value) params.set('status', statusFilter.value);
    if (siteFilter.value) params.set('site', siteFilter.value);
    if (resolutionFilter.value) params.set('resolution', resolutionFilter.value);
    if (keyword.value.trim()) params.set('keyword', keyword.value.trim());
    const data = unwrapResponse(await props.api.get(`${pluginBase.value}/upload/ledger?${params.toString()}`));
    items.value = data?.items || [];
    total.value = Number(data?.total || 0);
    counts.value = data?.counts || counts.value;
    options.value = data?.options || { sites: [], resolutions: [] };
  } catch (err) {
    error.value = err?.message || String(err || '加载直传台账失败');
  } finally {
    loading.value = false;
  }
}

function applyFilters() {
  page.value = 1;
  loadLedger();
}

function openDetail(item) {
  current.value = item;
  detailOpen.value = true;
}

async function retry(item) {
  if (!item?.hash) return
  try {
    unwrapResponse(await props.api.post(`${pluginBase.value}/upload/retry`, { hash: item.hash }));
    detailOpen.value = false;
    await loadLedger();
  } catch (err) {
    error.value = err?.message || String(err || '重试失败');
  }
}

onMounted(async () => {
  await loadLedger();
  timer = window.setInterval(() => {
    if (autoRefresh.value && document.visibilityState === 'visible' && !loading.value) loadLedger();
  }, 30000);
});
onUnmounted(() => {
  if (timer) window.clearInterval(timer);
});

return (_ctx, _cache) => {
  const _component_VIcon = _resolveComponent("VIcon");
  const _component_VSwitch = _resolveComponent("VSwitch");
  const _component_VBtn = _resolveComponent("VBtn");
  const _component_VSheet = _resolveComponent("VSheet");
  const _component_VBtnToggle = _resolveComponent("VBtnToggle");
  const _component_VSelect = _resolveComponent("VSelect");
  const _component_VTextField = _resolveComponent("VTextField");
  const _component_VAlert = _resolveComponent("VAlert");
  const _component_VChip = _resolveComponent("VChip");
  const _component_VDataTable = _resolveComponent("VDataTable");
  const _component_VPagination = _resolveComponent("VPagination");
  const _component_VCardText = _resolveComponent("VCardText");
  const _component_VSpacer = _resolveComponent("VSpacer");
  const _component_VCardActions = _resolveComponent("VCardActions");
  const _component_VCard = _resolveComponent("VCard");
  const _component_VDialog = _resolveComponent("VDialog");

  return (_openBlock$1(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("header", _hoisted_2, [
      _createElementVNode("div", _hoisted_3, [
        _createVNode(_component_VIcon, {
          icon: "mdi-clipboard-text-clock-outline",
          color: "primary",
          size: "30"
        }),
        _cache[9] || (_cache[9] = _createElementVNode("div", null, [
          _createElementVNode("h1", null, "直传台账"),
          _createElementVNode("p", null, "刷流 → 预筛 → 精判 → CD2 上传 115 的完整流水")
        ], -1))
      ]),
      _createElementVNode("div", _hoisted_4, [
        _createVNode(_component_VSwitch, {
          modelValue: autoRefresh.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((autoRefresh).value = $event)),
          label: "自动刷新",
          density: "compact",
          "hide-details": "",
          inset: ""
        }, null, 8, ["modelValue"]),
        _createVNode(_component_VBtn, {
          icon: "mdi-refresh",
          variant: "text",
          loading: loading.value,
          onClick: loadLedger
        }, null, 8, ["loading"])
      ])
    ]),
    _createElementVNode("div", _hoisted_5, [
      _createVNode(_component_VSheet, { class: "ledger-stat app-surface-static" }, {
        default: _withCtx(() => [
          _cache[10] || (_cache[10] = _createElementVNode("span", null, "今日新增", -1)),
          _createElementVNode("strong", null, _toDisplayString(counts.value.today || 0), 1)
        ]),
        _: 1
      }),
      _createVNode(_component_VSheet, { class: "ledger-stat app-surface-static" }, {
        default: _withCtx(() => [
          _cache[11] || (_cache[11] = _createElementVNode("span", null, "已上传 115", -1)),
          _createElementVNode("strong", null, _toDisplayString(counts.value.done || 0), 1)
        ]),
        _: 1
      }),
      _createVNode(_component_VSheet, { class: "ledger-stat app-surface-static" }, {
        default: _withCtx(() => [
          _cache[12] || (_cache[12] = _createElementVNode("span", null, "上传中", -1)),
          _createElementVNode("strong", null, _toDisplayString(counts.value.copying || 0), 1)
        ]),
        _: 1
      }),
      _createVNode(_component_VSheet, { class: "ledger-stat app-surface-static" }, {
        default: _withCtx(() => [
          _cache[13] || (_cache[13] = _createElementVNode("span", null, "已拒绝", -1)),
          _createElementVNode("strong", null, _toDisplayString(counts.value.review || 0), 1)
        ]),
        _: 1
      }),
      _createVNode(_component_VSheet, { class: "ledger-stat app-surface-static" }, {
        default: _withCtx(() => [
          _cache[14] || (_cache[14] = _createElementVNode("span", null, "重试中", -1)),
          _createElementVNode("strong", null, _toDisplayString(counts.value.retry || 0), 1)
        ]),
        _: 1
      }),
      _createVNode(_component_VSheet, { class: "ledger-stat app-surface-static" }, {
        default: _withCtx(() => [
          _cache[15] || (_cache[15] = _createElementVNode("span", null, "台账总数", -1)),
          _createElementVNode("strong", null, _toDisplayString(counts.value.all || 0), 1)
        ]),
        _: 1
      })
    ]),
    _createVNode(_component_VSheet, { class: "ledger-filters app-surface-static" }, {
      default: _withCtx(() => [
        _createVNode(_component_VBtnToggle, {
          "model-value": statusFilter.value,
          mandatory: "",
          density: "compact",
          color: "primary",
          divided: "",
          "onUpdate:modelValue": _cache[1] || (_cache[1] = value => { statusFilter.value = value; applyFilters(); })
        }, {
          default: _withCtx(() => [
            (_openBlock$1(), _createElementBlock(_Fragment, null, _renderList(statusChoices, (choice) => {
              return _createVNode(_component_VBtn, {
                key: choice.value,
                value: choice.value
              }, {
                default: _withCtx(() => [
                  _createTextVNode(_toDisplayString(choice.title), 1)
                ]),
                _: 2
              }, 1032, ["value"])
            }), 64))
          ]),
          _: 1
        }, 8, ["model-value"]),
        _createVNode(_component_VSelect, {
          modelValue: siteFilter.value,
          "onUpdate:modelValue": [
            _cache[2] || (_cache[2] = $event => ((siteFilter).value = $event)),
            applyFilters
          ],
          items: options.value.sites,
          label: "站点",
          density: "compact",
          clearable: "",
          "hide-details": "",
          style: {"max-width":"150px"}
        }, null, 8, ["modelValue", "items"]),
        _createVNode(_component_VSelect, {
          modelValue: resolutionFilter.value,
          "onUpdate:modelValue": [
            _cache[3] || (_cache[3] = $event => ((resolutionFilter).value = $event)),
            applyFilters
          ],
          items: options.value.resolutions,
          label: "分辨率",
          density: "compact",
          clearable: "",
          "hide-details": "",
          style: {"max-width":"140px"}
        }, null, 8, ["modelValue", "items"]),
        _createVNode(_component_VTextField, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((keyword).value = $event)),
          label: "搜索片名 / 种子 / 原因",
          density: "compact",
          "hide-details": "",
          clearable: "",
          style: {"min-width":"220px"},
          onKeyup: _withKeys(applyFilters, ["enter"])
        }, null, 8, ["modelValue"]),
        _createVNode(_component_VBtn, {
          variant: "tonal",
          color: "primary",
          onClick: applyFilters
        }, {
          default: _withCtx(() => [...(_cache[16] || (_cache[16] = [
            _createTextVNode("筛选", -1)
          ]))]),
          _: 1
        })
      ]),
      _: 1
    }),
    (error.value)
      ? (_openBlock$1(), _createBlock$1(_component_VAlert, {
          key: 0,
          type: "error",
          variant: "tonal",
          density: "compact"
        }, {
          default: _withCtx(() => [
            _createTextVNode(_toDisplayString(error.value), 1)
          ]),
          _: 1
        }))
      : _createCommentVNode$1("", true),
    _createVNode(_component_VSheet, { class: "ledger-table-wrap app-surface-static" }, {
      default: _withCtx(() => [
        _createVNode(_component_VDataTable, {
          headers: headers,
          items: items.value,
          loading: loading.value,
          "items-per-page": -1,
          "hide-default-footer": "",
          density: "comfortable",
          class: "ledger-table"
        }, {
          "item.created_at": _withCtx(({ item }) => [
            _createTextVNode(_toDisplayString(item.created_at ? _unref(formatDateTime)(item.created_at * 1000) : '-'), 1)
          ]),
          "item.status": _withCtx(({ item }) => [
            _createVNode(_component_VChip, {
              size: "small",
              color: statusColor(item.status),
              variant: "tonal"
            }, {
              default: _withCtx(() => [
                _createTextVNode(_toDisplayString(statusText(item.status)), 1)
              ]),
              _: 2
            }, 1032, ["color"])
          ]),
          "item.name": _withCtx(({ item }) => [
            _createElementVNode("div", _hoisted_6, [
              _createElementVNode("strong", null, _toDisplayString(item.title || item.name || '未知'), 1),
              (item.title && item.name !== item.title)
                ? (_openBlock$1(), _createElementBlock("span", _hoisted_7, _toDisplayString(item.name), 1))
                : _createCommentVNode$1("", true)
            ])
          ]),
          "item.site": _withCtx(({ item }) => [
            _createTextVNode(_toDisplayString(item.site || '-'), 1)
          ]),
          "item.resolution": _withCtx(({ item }) => [
            _createTextVNode(_toDisplayString(item.resolution || '-'), 1)
          ]),
          "item.size": _withCtx(({ item }) => [
            _createTextVNode(_toDisplayString(item.size ? _unref(formatBytes)(item.size) : '-'), 1)
          ]),
          "item.reason": _withCtx(({ item }) => [
            _createElementVNode("div", _hoisted_8, [
              _createElementVNode("span", null, _toDisplayString(item.reason || (item.status === 'done' ? '已上传 115' : '-')), 1),
              (item.target_name)
                ? (_openBlock$1(), _createElementBlock("small", _hoisted_9, _toDisplayString(item.dst_dir) + "/" + _toDisplayString(item.target_name), 1))
                : _createCommentVNode$1("", true)
            ])
          ]),
          "item.actions": _withCtx(({ item }) => [
            _createVNode(_component_VBtn, {
              size: "small",
              variant: "text",
              onClick: $event => (openDetail(item))
            }, {
              default: _withCtx(() => [...(_cache[17] || (_cache[17] = [
                _createTextVNode("详情", -1)
              ]))]),
              _: 1
            }, 8, ["onClick"]),
            (['review', 'retry'].includes(item.status))
              ? (_openBlock$1(), _createBlock$1(_component_VBtn, {
                  key: 0,
                  size: "small",
                  variant: "text",
                  color: "primary",
                  onClick: $event => (retry(item))
                }, {
                  default: _withCtx(() => [...(_cache[18] || (_cache[18] = [
                    _createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"]))
              : _createCommentVNode$1("", true)
          ]),
          "no-data": _withCtx(() => [...(_cache[19] || (_cache[19] = [
            _createElementVNode("div", { class: "ledger-empty" }, "暂无直传台账记录", -1)
          ]))]),
          _: 1
        }, 8, ["items", "loading"]),
        _createElementVNode("div", _hoisted_10, [
          _createElementVNode("span", null, "共 " + _toDisplayString(total.value) + " 条", 1),
          _createVNode(_component_VPagination, {
            modelValue: page.value,
            "onUpdate:modelValue": [
              _cache[5] || (_cache[5] = $event => ((page).value = $event)),
              loadLedger
            ],
            length: totalPages.value,
            "total-visible": 7,
            density: "comfortable"
          }, null, 8, ["modelValue", "length"])
        ])
      ]),
      _: 1
    }),
    _createVNode(_component_VDialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((detailOpen).value = $event)),
      "max-width": "46rem"
    }, {
      default: _withCtx(() => [
        (current.value)
          ? (_openBlock$1(), _createBlock$1(_component_VCard, {
              key: 0,
              title: "直传台账详情"
            }, {
              default: _withCtx(() => [
                _createVNode(_component_VCardText, { class: "ledger-detail" }, {
                  default: _withCtx(() => [
                    _createElementVNode("div", null, [
                      _cache[20] || (_cache[20] = _createElementVNode("span", null, "影片", -1)),
                      _createElementVNode("strong", null, _toDisplayString(current.value.title || current.value.name), 1)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[21] || (_cache[21] = _createElementVNode("span", null, "原始种子", -1)),
                      _createElementVNode("strong", _hoisted_11, _toDisplayString(current.value.name), 1)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[22] || (_cache[22] = _createElementVNode("span", null, "状态", -1)),
                      _createVNode(_component_VChip, {
                        size: "small",
                        color: statusColor(current.value.status),
                        variant: "tonal",
                        style: {"width":"fit-content"}
                      }, {
                        default: _withCtx(() => [
                          _createTextVNode(_toDisplayString(statusText(current.value.status)), 1)
                        ]),
                        _: 1
                      }, 8, ["color"])
                    ]),
                    _createElementVNode("div", null, [
                      _cache[23] || (_cache[23] = _createElementVNode("span", null, "站点 / 分辨率", -1)),
                      _createElementVNode("strong", null, _toDisplayString(current.value.site || '-') + " / " + _toDisplayString(current.value.resolution || '-'), 1)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[24] || (_cache[24] = _createElementVNode("span", null, "大小 / 尝试次数", -1)),
                      _createElementVNode("strong", null, _toDisplayString(current.value.size ? _unref(formatBytes)(current.value.size) : '-') + " / " + _toDisplayString(current.value.attempts || 0), 1)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[25] || (_cache[25] = _createElementVNode("span", null, "拒绝原因", -1)),
                      _createElementVNode("strong", null, _toDisplayString(current.value.reason || '-'), 1)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[26] || (_cache[26] = _createElementVNode("span", null, "TMDB / 年份", -1)),
                      _createElementVNode("strong", null, _toDisplayString(current.value.tmdb || '-') + " / " + _toDisplayString(current.value.year || '-'), 1)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[27] || (_cache[27] = _createElementVNode("span", null, "音轨判定", -1)),
                      _createElementVNode("strong", null, _toDisplayString(current.value.audio || '-'), 1)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[28] || (_cache[28] = _createElementVNode("span", null, "115 目标", -1)),
                      _createElementVNode("strong", _hoisted_12, _toDisplayString(current.value.dst_dir && current.value.target_name ? `${current.value.dst_dir}/${current.value.target_name}` : '-'), 1)
                    ]),
                    _createElementVNode("div", null, [
                      _cache[29] || (_cache[29] = _createElementVNode("span", null, "hash", -1)),
                      _createElementVNode("strong", _hoisted_13, _toDisplayString(current.value.hash), 1)
                    ])
                  ]),
                  _: 1
                }),
                _createVNode(_component_VCardActions, null, {
                  default: _withCtx(() => [
                    _createVNode(_component_VSpacer),
                    _createVNode(_component_VBtn, {
                      variant: "text",
                      onClick: _cache[6] || (_cache[6] = $event => (detailOpen.value = false))
                    }, {
                      default: _withCtx(() => [...(_cache[30] || (_cache[30] = [
                        _createTextVNode("关闭", -1)
                      ]))]),
                      _: 1
                    }),
                    (['review', 'retry'].includes(current.value.status))
                      ? (_openBlock$1(), _createBlock$1(_component_VBtn, {
                          key: 0,
                          color: "primary",
                          variant: "flat",
                          onClick: _cache[7] || (_cache[7] = $event => (retry(current.value)))
                        }, {
                          default: _withCtx(() => [...(_cache[31] || (_cache[31] = [
                            _createTextVNode("重新判定/重试", -1)
                          ]))]),
                          _: 1
                        }))
                      : _createCommentVNode$1("", true)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : _createCommentVNode$1("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const UploadLedger = /*#__PURE__*/_export_sfc(_sfc_main$1, [['__scopeId',"data-v-6a4b9966"]]);

const {openBlock:_openBlock,createBlock:_createBlock,createCommentVNode:_createCommentVNode} = await importShared('vue');


const _sfc_main = {
  __name: 'AppPage',
  props: {
  api: { type: Object, default: () => ({}) },
  navKey: { type: String, default: 'main' },
  pluginId: { type: String, default: 'BrushFlow' },
},
  emits: ['action'],
  setup(__props) {





return (_ctx, _cache) => {
  return (__props.navKey === 'ledger')
    ? (_openBlock(), _createBlock(UploadLedger, {
        key: 0,
        api: __props.api,
        "plugin-id": __props.pluginId
      }, null, 8, ["api", "plugin-id"]))
    : (_openBlock(), _createBlock(BrushFlowWorkbench, {
        key: 1,
        api: __props.api,
        "plugin-id": __props.pluginId,
        onAction: _cache[0] || (_cache[0] = $event => (_ctx.$emit('action')))
      }, null, 8, ["api", "plugin-id"]))
}
}

};

export { _sfc_main as default };
