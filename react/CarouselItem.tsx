import * as React from 'react'
import { useCssHandles } from 'vtex.css-handles'

const CSS_HANDLES = [
  'carouselItem',
  'itemImage',
  'itemImageContainer',
  'itemContent',
  'itemTitle',
  'itemDescription',
  'itemLink'
] as const

interface CarouselItemProps {
  image: string
  imageAlt?: string
  title?: string
  description?: string
  link?: string
  linkNewTab?: boolean
  children?: React.ReactNode
}

const CarouselItem: React.FC<CarouselItemProps> & { 
  schema?: Record<string, any>  
} = ({
  image,
  imageAlt = '',
  title,
  description,
  link,
  linkNewTab = false,
  children
}) => {
  const { handles } = useCssHandles(CSS_HANDLES)
  const {
    carouselItem,
    itemImageContainer,
    itemImage,
    itemContent,
    itemTitle,
    itemDescription: itemDescriptionHandle, 
    itemLink
  } = handles

  const content = (
    <div 
      className={carouselItem}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: '10px',
        boxSizing: 'border-box'
      }}
    >
      {image && (
        <div 
          className={itemImageContainer}
          style={{
            width: '100%',
            height: '200px',
            overflow: 'hidden',
            borderRadius: '8px',
            marginBottom: '15px',
            flexShrink: 0
          }}
        >
          <img
            src={image}
            alt={imageAlt || title || 'Slide image'}
            className={itemImage}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
            loading="lazy"
          />
        </div>
      )}

      <div 
        className={itemContent}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {title && (
          <h3 
            className={itemTitle}
            style={{
              fontSize: '1.125rem',
              margin: '0 0 10px 0',
              color: '#333',
              lineHeight: '1.4'
            }}
            dangerouslySetInnerHTML={{ __html: title }} 
          />
        )}
        
        {description && (
          <div 
            className={itemDescriptionHandle}
            style={{
              fontSize: '0.9375rem',
              lineHeight: '1.5',
              color: '#666',
              marginBottom: '10px',
              flex: 1
            }}
            dangerouslySetInnerHTML={{ __html: description }} 
          />
        )}
        
        {children}
      </div>
    </div>
  )

  if (link) {
    return (
      <a
        href={link}
        className={`${itemLink} no-underline color-inherit`}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          textDecoration: 'none',
          color: 'inherit'
        }}
        target={linkNewTab ? '_blank' : '_self'}
        rel={linkNewTab ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    )
  }

  return content
}

CarouselItem.schema = {
  title: 'Item do Carrossel',
  description: 'Slide individual do carrossel',
  type: 'object',
  properties: {
    image: {
      title: 'Imagem',
      type: 'string',
      widget: {
        'ui:widget': 'image-uploader'
      }
    },
    imageAlt: {
      title: 'Texto alternativo',
      type: 'string'
    },
    title: {
      title: 'Título',
      type: 'string',
      widget: {
        'ui:widget': 'textarea'
      }
    },
    description: {
      title: 'Descrição',
      type: 'string',
      widget: {
        'ui:widget': 'textarea'
      }
    },
    link: {
      title: 'Link',
      type: 'string'
    },
    linkNewTab: {
      title: 'Abrir link em nova aba',
      type: 'boolean',
      default: false
    }
  }
}

export default CarouselItem