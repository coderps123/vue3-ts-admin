import { ref, onMounted } from 'vue'
import { Graph, Shape } from '@antv/x6'
import { Stencil } from '@antv/x6-plugin-stencil'
import { Transform } from '@antv/x6-plugin-transform'
import { Selection } from '@antv/x6-plugin-selection'
import { Snapline } from '@antv/x6-plugin-snapline'
import { Keyboard } from '@antv/x6-plugin-keyboard'
import { Clipboard } from '@antv/x6-plugin-clipboard'
import { History } from '@antv/x6-plugin-history'

import { resetSidebar, TeleportContainer } from './config'

export default function (): any {
  const graph = ref<Graph | null>(null)
  const graphRef = ref<HTMLElement | undefined>(undefined)
  function initGraph() {
    return new Graph({
      container: graphRef.value,
      grid: true,
      autoResize: true,
      height: 700,
      width: 1000,
      panning: {
        enabled: true,
        modifiers: ['ctrl'],
        eventTypes: ['leftMouseDown']
      },
      mousewheel: {
        enabled: true,
        zoomAtMousePosition: true,
        modifiers: 'ctrl',
        minScale: 0.5,
        maxScale: 3
      },
      connecting: {
        router: 'manhattan',
        connector: {
          name: 'rounded',
          args: {
            radius: 8
          }
        },
        anchor: 'center',
        connectionPoint: 'anchor',
        allowBlank: false,
        snap: {
          radius: 20
        },
        createEdge() {
          return new Shape.Edge({
            router: { name: 'manhattan' },
            connector: { name: 'rounded' },
            attrs: {
              line: {
                stroke: '#faad14',
                targetMarker: 'classic'
              }
            }
          })
        },
        validateConnection({ targetMagnet }) {
          return !!targetMagnet
        }
      },
      highlighting: {
        magnetAdsorbed: {
          name: 'stroke',
          args: {
            attrs: {
              fill: '#5F95FF',
              stroke: '#5F95FF'
            }
          }
        }
      }
    })
  }

  const stencilRef = ref<HTMLElement | null>(null)
  const stencil = ref<Stencil | null>(null)
  // #region 初始化 stencil
  function initStencil() {
    const stencil = new Stencil({
      title: '流程图',
      target: graph.value as any,
      stencilGraphWidth: 200,
      stencilGraphHeight: 180,
      collapsable: true,
      groups: [
        {
          title: '基础流程图',
          name: 'group1'
        },
        {
          title: '系统设计图',
          name: 'group2',
          graphHeight: 250,
          layoutOptions: {
            rowHeight: 70
          }
        },
        {
          title: '自定义节点设计图',
          name: 'group3',
          graphHeight: 250,
          layoutOptions: {
            rowHeight: 100,
            columnWidth: 160,
            columns: 1
          }
        }
      ],
      layoutOptions: {
        columns: 2,
        columnWidth: 80,
        rowHeight: 55
      }
    })
    stencilRef.value!.appendChild(stencil.container)
    return stencil
  }

  onMounted(() => {
    graph.value = initGraph()
    stencil.value = initStencil()

    // #region 使用插件
    graph.value
      .use(
        new Transform({
          resizing: true,
          rotating: true
        })
      )
      .use(
        new Selection({
          rubberband: true,
          showNodeSelectionBox: true
        })
      )
      .use(new Snapline())
      .use(new Keyboard())
      .use(new Clipboard())
      .use(new History())

    // 初始化左侧配置栏
    resetSidebar(graph, stencil)
    // 注册鼠标监听事件
    listenMouseenterEvent(graph, graphRef)
    // 注册快捷键监听事件
    listenKeyEvent(graph)
  })

  return {
    graphRef,
    graph,
    stencil,
    stencilRef,
    TeleportContainer
  }
}

// 控制连接桩显示/隐藏
const showPorts = (ports, show: boolean) => {
  for (let i = 0, len = ports.length; i < len; i += 1) {
    ports[i].style.visibility = show ? 'visible' : 'hidden'
  }
}

function listenMouseenterEvent(graph, graphRef) {
  graph.value.on('node:mouseenter', () => {
    const ports = graphRef.value.querySelectorAll('.x6-port-body')
    showPorts(ports, true)
  })
  graph.value.on('node:mouseleave', () => {
    const ports = graphRef.value.querySelectorAll('.x6-port-body')
    showPorts(ports, false)
  })
  graph.value.on('node:contextmenu', e => {
    console.log(e)
  })
}

function listenKeyEvent(graph) {
  // #region 快捷键与事件
  graph.value.bindKey(['meta+c', 'ctrl+c'], () => {
    const cells = graph.value.getSelectedCells()
    if (cells.length) {
      graph.value.copy(cells)
    }
    return false
  })
  graph.value.bindKey(['meta+x', 'ctrl+x'], () => {
    const cells = graph.value.getSelectedCells()
    if (cells.length) {
      graph.value.cut(cells)
    }
    return false
  })
  graph.value.bindKey(['meta+v', 'ctrl+v'], () => {
    if (!graph.value.isClipboardEmpty()) {
      const cells = graph.value.paste({ offset: 32 })
      graph.value.cleanSelection()
      graph.value.select(cells)
    }
    return false
  })

  // undo redo
  graph.value.bindKey(['meta+z', 'ctrl+z'], () => {
    if (graph.value.canUndo()) {
      graph.value.undo()
    }
    return false
  })
  graph.value.bindKey(['meta+shift+z', 'ctrl+shift+z'], () => {
    if (graph.value.canRedo()) {
      graph.value.redo()
    }
    return false
  })

  // select all
  graph.value.bindKey(['meta+a', 'ctrl+a'], () => {
    const nodes = graph.value.getNodes()
    if (nodes) {
      graph.value.select(nodes)
    }
  })

  // delete
  graph.value.bindKey('backspace', () => {
    const cells = graph.value.getSelectedCells()
    if (cells.length) {
      graph.value.removeCells(cells)
    }
  })

  // zoom
  graph.value.bindKey(['ctrl+1', 'meta+1'], () => {
    const zoom = graph.value.zoom()
    if (zoom < 1.5) {
      graph.value.zoom(0.1)
    }
  })
  graph.value.bindKey(['ctrl+2', 'meta+2'], () => {
    const zoom = graph.value.zoom()
    if (zoom > 0.5) {
      graph.value.zoom(-0.1)
    }
  })
}
