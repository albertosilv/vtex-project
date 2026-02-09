import * as React from 'react'
import { SliderLayout } from 'vtex.slider-layout'
import { useListContext } from 'vtex.list-context'
import './styles.css'

interface Props {
  showArrows?: 'mobileOnly' | 'desktopOnly' | 'always' | 'never'
  showDots?: 'mobileOnly' | 'desktopOnly' | 'always' | 'never'
  autoplay?: {
    timeout: number
    stopOnHover?: boolean
  }
  itemsPerPage?: {
    desktop: number
    tablet: number
    phone: number
  }
  arrowSize?: number
  centerMode?: 'center' | 'to-the-left' | 'disabled'
  children?: React.ReactNode
}

const EditableCarousel: React.FC<Props> & { 
  schema?: Record<string, any>
} = ({
  showArrows = 'always',
  showDots = 'always',
  autoplay = undefined,
  itemsPerPage = {
    desktop: 3,
    tablet: 2,
    phone: 1
  },
  arrowSize = 25,
  centerMode = 'disabled',
  children
}) => {
  const { list } = useListContext()

  
  React.useEffect(() => {
    console.log('Carrossel configurado:', {
      showArrows,
      showDots,
      autoplay,
      itemsPerPage,
      arrowSize,
      slidesCount: list.length
    })
  }, [showArrows, showDots, autoplay, itemsPerPage, arrowSize, list.length])



  const slides = React.Children.count(children) > 0 || list.length > 0 
    ? (children || list) 
    : (
        <div style={{ 
          padding: '40px', 
          background: '#f5f5f5', 
          textAlign: 'center',
          borderRadius: '8px'
        }}>
          <h3>Carrossel Editável</h3>
          <p>Adicione slides usando o Site Editor</p>
          <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '10px' }}>
            Use blocos como <strong>rich-text</strong>, <strong>image</strong> ou <strong>carousel-item</strong>
          </p>
        </div>
      )

      console.log('Children:',children)

  return (
    <div 
      className="editable-carousel-container"
      style={{ 
        padding: '20px 0',
        position: 'relative'
      }}
      role="region"
      aria-label="Carrossel de conteúdo"
    >
      <SliderLayout
        itemsPerPage={itemsPerPage}
        infinite={!!autoplay}
        showNavigationArrows={showArrows}
        showPaginationDots={showDots}
        autoplay={autoplay}
        arrowSize={arrowSize}
        centerMode={centerMode}
        fullWidth={false}
        label="Carrossel navegável"
        navigationStep="page"
        slideTransition={{
          speed: 400,
          delay: 0,
          timing: 'ease'
        }}
      >
        {slides}
      </SliderLayout>
    </div>
  )
}

EditableCarousel.schema = {
  title: 'Carrossel Editável',
  description: 'Carrossel totalmente personalizável via Site Editor. Adicione, remova ou reordene itens.',
  type: 'object',
  properties: {
    showArrows: {
      title: 'Mostrar setas de navegação',
      description: 'Quando as setas de navegação devem ser exibidas',
      type: 'string',
      enum: ['mobileOnly', 'desktopOnly', 'always', 'never'],
      default: 'always',
      enumNames: [
        'Apenas no mobile',
        'Apenas no desktop', 
        'Sempre',
        'Nunca'
      ]
    },
    showDots: {
      title: 'Mostrar pontos de paginação',
      description: 'Quando os pontos de paginação devem ser exibidos',
      type: 'string',
      enum: ['mobileOnly', 'desktopOnly', 'always', 'never'],
      default: 'always',
      enumNames: [
        'Apenas no mobile',
        'Apenas no desktop',
        'Sempre',
        'Nunca'
      ]
    },
    autoplay: {
      title: 'Reprodução automática',
      description: 'Configuração da reprodução automática',
      type: 'object',
      properties: {
        timeout: {
          title: 'Intervalo (milissegundos)',
          type: 'number',
          default: 3000,
          minimum: 1000
        },
        stopOnHover: {
          title: 'Parar ao passar o mouse',
          type: 'boolean',
          default: true
        }
      }
    },
    itemsPerPage: {
      title: 'Itens visíveis por tela',
      description: 'Número de slides visíveis em cada tipo de dispositivo',
      type: 'object',
      properties: {
        desktop: {
          title: 'Desktop',
          type: 'number',
          default: 3,
          minimum: 1,
          maximum: 6
        },
        tablet: {
          title: 'Tablet',
          type: 'number',
          default: 2,
          minimum: 1,
          maximum: 4
        },
        phone: {
          title: 'Celular',
          type: 'number',
          default: 1,
          minimum: 1,
          maximum: 2
        }
      }
    },
    arrowSize: {
      title: 'Tamanho das setas (px)',
      type: 'number',
      default: 25,
      minimum: 15,
      maximum: 50
    },
    centerMode: {
      title: 'Modo de centralização',
      description: 'Controla como os slides são posicionados',
      type: 'string',
      enum: ['center', 'to-the-left', 'disabled'],
      default: 'disabled',
      enumNames: [
        'Centralizado (mostra parte dos slides adjacentes)',
        'Alinhado à esquerda (mostra parte do próximo slide)',
        'Desabilitado (ocupa toda a largura)'
      ]
    }
  }
}

export default EditableCarousel