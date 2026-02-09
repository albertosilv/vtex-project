import * as React from 'react'

declare const FileReader: any;
declare const fetch: any;

const ContactProductForm = () => {
    const [formData, setFormData] = React.useState({
        clientName: '',
        email: '',
        phone: '',
        orderId: '',
        skuId: '',
        productName: '',
        message: ''
    })

    const [isSubmitting, setIsSubmitting] = React.useState(false)
    const [submitSuccess, setSubmitSuccess] = React.useState(false)
    const [imageBase64, setImageBase64] = React.useState('')

    const [errors, setErrors] = React.useState<Record<string, string>>({})
    const [fileName, setFileName] = React.useState('')

    const handleInputChange = (e: any) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const handlePhoneChange = (e: any) => {
        let numbers = e.target.value.replace(/\D/g, '')

        numbers = numbers.substring(0, 11)

        let formatted = ''

        if (numbers.length > 0) {
            formatted = `(${numbers.substring(0, 2)}`
        }

        if (numbers.length > 2) {
            formatted += `) ${numbers.substring(2, 7)}`
        }

        if (numbers.length > 7) {
            formatted += `-${numbers.substring(7, 11)}`
        }

        setFormData(prev => ({ ...prev, phone: formatted }))
    }

    const handleFileChange = (e: any) => {
        const file = e.target.files?.[0]
        if (file) {
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png']
            const maxSize = 5 * 1024 * 1024

            if (!validTypes.includes(file.type)) {
                setErrors(prev => ({ ...prev, image: 'Apenas imagens JPG ou PNG são permitidas' }))
                return
            }

            if (file.size > maxSize) {
                setErrors(prev => ({ ...prev, image: 'Imagem muito grande. Máximo: 5MB' }))
                return
            }

            setFileName(file.name)
            setErrors(prev => ({ ...prev, image: '' }))

            const reader = new FileReader()
            reader.onloadend = () => {
                setImageBase64(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const validateForm = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.clientName.trim()) newErrors.clientName = 'Nome é obrigatório'
        if (!formData.email.trim()) {
            newErrors.email = 'E-mail é obrigatório'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'E-mail inválido'
        }
        if (!formData.orderId.trim()) newErrors.orderId = 'Número do pedido é obrigatório'
        if (!formData.skuId.trim()) newErrors.skuId = 'SKU do produto é obrigatório'
        if (!formData.productName.trim()) newErrors.productName = 'Nome do produto é obrigatório'
        if (!formData.message.trim()) {
            newErrors.message = 'Mensagem é obrigatória'
        } else if (formData.message.length > 1000) {
            newErrors.message = 'Mensagem muito longa (máximo 1000 caracteres)'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: any) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)
        setErrors(prev => ({ ...prev, submit: '' }))

        try {
            const masterData = {
                clientName: formData.clientName,
                email: formData.email,
                phone: formData.phone || '',
                orderId: formData.orderId,
                skuId: formData.skuId,
                productName: formData.productName,
                message: formData.message,
                image: imageBase64 || '', 
            }

            console.log('📤 Enviando para Master Data V1:', masterData)

            const response = await fetch(
                `/api/dataentities/PR/documents`,
                {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/vnd.vtex.ds.v10+json',
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(masterData)
                }
            );

            if (response.ok) {
                const result = await response.json()
                console.log('✅ Documento criado no Master Data V1:', result)

                setSubmitSuccess(true)
                setTimeout(() => setSubmitSuccess(false), 3000)

                setFormData({
                    clientName: '',
                    email: '',
                    phone: '',
                    orderId: '',
                    skuId: '',
                    productName: '',
                    message: ''
                })
                setFileName('')
                setImageBase64('')

            } else {
                const errorText = await response.text()
                console.error('❌ Erro do Master Data:', errorText)
                throw new Error(`Erro ${response.status}: ${errorText}`)
            }

        } catch (error) {
            console.error('❌ Erro ao enviar formulário:', error)
            setErrors(prev => ({
                ...prev,
                submit: 'Erro ao enviar formulário. Tente novamente ou entre em contato diretamente.'
            }))
        } finally {
            setIsSubmitting(false)
        }
    }
    return (
        <div style={{
            maxWidth: '800px',
            margin: '2rem auto',
            padding: '3rem',
            backgroundColor: 'white',
            borderRadius: '20px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e9ecef'
        }}>
            {submitSuccess && (
                <div style={{
                    backgroundColor: '#d1fae5',
                    color: '#065f46',
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '2rem',
                    textAlign: 'center',
                    border: '1px solid #a7f3d0'
                }}>
                    ✅ Formulário enviado com sucesso! Entraremos em contato em breve.
                </div>
            )}

            <form onSubmit={handleSubmit}>
                {/* Seção: Informações Pessoais */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <h3 style={{
                        color: '#4a5568',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        marginBottom: '1.5rem',
                        paddingBottom: '0.5rem',
                        borderBottom: '2px solid #e2e8f0'
                    }}>
                        👤 Informações Pessoais
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                color: '#4a5568',
                                fontWeight: 500
                            }}>
                                Nome Completo *
                            </label>
                            <input
                                type="text"
                                name="clientName"
                                value={formData.clientName}
                                onChange={handleInputChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: `1px solid ${errors.clientName ? '#f56565' : '#e2e8f0'}`,
                                    borderRadius: '8px',
                                    fontSize: '1rem'
                                }}
                                placeholder="Digite seu nome completo"
                            />
                            {errors.clientName && (
                                <span style={{ color: '#f56565', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                                    {errors.clientName}
                                </span>
                            )}
                        </div>

                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                color: '#4a5568',
                                fontWeight: 500
                            }}>
                                E-mail *
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: `1px solid ${errors.email ? '#f56565' : '#e2e8f0'}`,
                                    borderRadius: '8px',
                                    fontSize: '1rem'
                                }}
                                placeholder="seu@email.com"
                            />
                            {errors.email && (
                                <span style={{ color: '#f56565', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                                    {errors.email}
                                </span>
                            )}
                        </div>
                    </div>

                    <div style={{ marginTop: '1.5rem' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            color: '#4a5568',
                            fontWeight: 500
                        }}>
                            Telefone
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handlePhoneChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid #e2e8f0',
                                borderRadius: '8px',
                                fontSize: '1rem'
                            }}
                            placeholder="(99) 99999-9999"
                        />
                    </div>
                </div>

                {/* Seção: Informações do Produto */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <h3 style={{
                        color: '#4a5568',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        marginBottom: '1.5rem',
                        paddingBottom: '0.5rem',
                        borderBottom: '2px solid #e2e8f0'
                    }}>
                        🛍️ Informações do Produto
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                color: '#4a5568',
                                fontWeight: 500
                            }}>
                                Número do Pedido *
                            </label>
                            <input
                                type="text"
                                name="orderId"
                                value={formData.orderId}
                                onChange={handleInputChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: `1px solid ${errors.orderId ? '#f56565' : '#e2e8f0'}`,
                                    borderRadius: '8px',
                                    fontSize: '1rem'
                                }}
                                placeholder="Ex: BR123456789"
                            />
                            {errors.orderId && (
                                <span style={{ color: '#f56565', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                                    {errors.orderId}
                                </span>
                            )}
                        </div>

                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                color: '#4a5568',
                                fontWeight: 500
                            }}>
                                SKU do Produto *
                            </label>
                            <input
                                type="text"
                                name="skuId"
                                value={formData.skuId}
                                onChange={handleInputChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    border: `1px solid ${errors.skuId ? '#f56565' : '#e2e8f0'}`,
                                    borderRadius: '8px',
                                    fontSize: '1rem'
                                }}
                                placeholder="Ex: PROD-12345"
                            />
                            {errors.skuId && (
                                <span style={{ color: '#f56565', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                                    {errors.skuId}
                                </span>
                            )}
                        </div>
                    </div>

                    <div style={{ marginTop: '1.5rem' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            color: '#4a5568',
                            fontWeight: 500
                        }}>
                            Nome do Produto *
                        </label>
                        <input
                            type="text"
                            name="productName"
                            value={formData.productName}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: `1px solid ${errors.productName ? '#f56565' : '#e2e8f0'}`,
                                borderRadius: '8px',
                                fontSize: '1rem'
                            }}
                            placeholder="Nome completo do produto"
                        />
                        {errors.productName && (
                            <span style={{ color: '#f56565', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                                {errors.productName}
                            </span>
                        )}
                    </div>
                </div>

                {/* Seção: Detalhes do Problema */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <h3 style={{
                        color: '#4a5568',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        marginBottom: '1.5rem',
                        paddingBottom: '0.5rem',
                        borderBottom: '2px solid #e2e8f0'
                    }}>
                        📝 Detalhes do Problema
                    </h3>

                    <div>
                        <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            color: '#4a5568',
                            fontWeight: 500
                        }}>
                            Mensagem *
                            <span style={{ fontSize: '0.875rem', color: '#a0aec0', marginLeft: '0.5rem' }}>
                                ({formData.message.length}/1000 caracteres)
                            </span>
                        </label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            rows={5}
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: `1px solid ${errors.message ? '#f56565' : '#e2e8f0'}`,
                                borderRadius: '8px',
                                fontSize: '1rem'
                            }}
                            placeholder="Descreva detalhadamente o problema encontrado..."
                        />
                        {errors.message && (
                            <span style={{ color: '#f56565', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                                {errors.message}
                            </span>
                        )}
                    </div>
                </div>

                {/* Seção: Upload de Imagem */}
                {/* Seção: Upload de Imagem */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <h3 style={{
                        color: '#4a5568',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        marginBottom: '1.5rem',
                        paddingBottom: '0.5rem',
                        borderBottom: '2px solid #e2e8f0'
                    }}>
                        📷 Anexar Imagem
                    </h3>

                    <div>
                        <input
                            type="file"
                            accept="image/jpeg,image/jpg,image/png"
                            onChange={handleFileChange}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                border: `2px dashed ${errors.image ? '#f56565' : '#cbd5e0'}`,
                                borderRadius: '12px',
                                backgroundColor: '#f7fafc',
                                fontSize: '1rem'
                            }}
                        />

                        {fileName && (
                            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                                <span style={{ color: '#4a5568', fontWeight: 500 }}>
                                    ✅ Arquivo selecionado: {fileName}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setFileName('')}
                                    style={{
                                        backgroundColor: '#fed7d7',
                                        color: '#c53030',
                                        border: 'none',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '6px',
                                        fontSize: '0.875rem',
                                        cursor: 'pointer',
                                        marginLeft: '1rem'
                                    }}
                                >
                                    Remover
                                </button>
                            </div>
                        )}

                        <div style={{
                            textAlign: 'center',
                            marginTop: '0.5rem',
                            color: '#a0aec0',
                            fontSize: '0.875rem'
                        }}>
                            Formatos: JPG, PNG • Máximo: 5MB
                        </div>

                        {errors.image && (
                            <span style={{ color: '#f56565', fontSize: '0.875rem', marginTop: '0.5rem', display: 'block', textAlign: 'center' }}>
                                {errors.image}
                            </span>
                        )}
                    </div>
                </div>

                {/* Botão de Envio */}
                <div style={{ textAlign: 'center' }}>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                            backgroundColor: isSubmitting ? '#a0aec0' : '#667eea',
                            color: 'white',
                            border: 'none',
                            padding: '1rem 3rem',
                            borderRadius: '10px',
                            fontSize: '1.125rem',
                            fontWeight: 600,
                            cursor: isSubmitting ? 'not-allowed' : 'pointer',
                            minWidth: '200px'
                        }}
                    >
                        {isSubmitting ? 'Enviando...' : 'Enviar Relatório'}
                    </button>

                    <div style={{
                        marginTop: '1rem',
                        color: '#a0aec0',
                        fontSize: '0.875rem'
                    }}>
                        * Campos obrigatórios
                    </div>
                </div>
            </form>
        </div>
    )
}

export default ContactProductForm