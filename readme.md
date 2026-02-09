# Formulário de Reclamação de Produto 🌟

## Visão Geral
Aplicação **VTEX IO** para registro de reclamações sobre produtos, com carrossel editável e integração com **Master Data V1** para armazenamento e acionamento automático de e-mails.

---

## 🚀 Instalação e VTEX Link

### Pré-requisitos
- VTEX CLI instalado e configurado
- Acesso à conta VTEX (`frncubo`)
- Node.js 14+ e npm/yarn

### Passos de Instalação
```bash

# Criar a pasta
mkdir institutional-guarantee

# Faça login na VTEX
vtex login frncubo

# Instale as dependências
vtex use albertosilva

# Faça link da app
vtex link
```

### Verificações pós-instalação
```bash
# Verifique se a app está linkada
vtex ls
```

Acesse o Site Editor em:
```
/institucional/garantia
```

---

## 🗄️ Criação da Entidade PR no Master Data V1

### Passo a Passo Conceitual

1. Acesse o Master Data:
   - Admin VTEX: `Master Data > Data Entities`
   - Ou via API: `GET /api/dataentities`

2. Crie a nova entidade:
   - Nome: `PR` (Product Reports)
   - Escopo: `private`

3. Defina os campos:
```json
{
  "clientName": { "type": "string", "required": true },
  "email": { "type": "string", "required": true },
  "phone": { "type": "string" },
  "orderId": { "type": "string", "required": true },
  "skuId": { "type": "string", "required": true },
  "productName": { "type": "string", "required": true },
  "message": { "type": "string", "required": true, "maxLength": 1000 },
  "image": { "type": "string" },
  "createdAt": { "type": "datetime" },
  "status": { "type": "string", "default": "pending" }
}
```

### Configurações importantes
- Habilitar histórico de alterações
- Definir índices para `orderId` e `email`
- Configurar timeout apropriado (sugerido: 30s)

### Validação via API
```bash
curl -X GET \
  'https://{account}.vtexcommercestable.com.br/api/dataentities/PR' \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/vnd.vtex.ds.v10+json'
```

---

## 📧 Configuração do Trigger + Email

### Arquitetura de Notificação
```
Formulário → Master Data (PR) → Trigger → Email Template → Cliente
```

### Criar Trigger
```json
{
  "name": "PR_NewComplaint",
  "isActive": true,
  "entity": "PR",
  "condition": "status='pending'",
  "action": {
    "type": "email",
    "provider": "sendgrid",
    "to": "{!email}",
    "subject": "Recebemos sua reclamação - Protocolo {!id}",
    "templateId": "d-1234567890"
  }
}
```

### Template de Email (exemplo)
```html
<h1>Olá {clientName}!</h1>
<p>Recebemos sua reclamação sobre: <strong>{productName}</strong></p>
<p>Pedido: {orderId} | Protocolo: {id}</p>
<p>Nossa equipe analisará em até 24h úteis.</p>
<a href="https://{account}.myvtex.com/account#/complaints/{id}">
  Acompanhar status
</a>
```

### Teste do fluxo
- Enviar formulário de teste
- Verificar logs do Master Data
- Confirmar recebimento do email

---

## 🖼️ Estratégia Adotada para Imagem (e Limitações)

### Implementação Atual
**Base64 no Master Data**
- Imagens convertidas para string base64
- Armazenadas diretamente no campo `image`

### Validações
```javascript
// Tipos permitidos: JPG, JPEG, PNG
// Tamanho máximo: 5MB
// Resolução recomendada: até 1920x1080px
```

### Limitações Conhecidas
**Master Data V1:**
- Limite de 1MB por campo string
- Base64 aumenta tamanho em ~33%
- Solução: reduzir qualidade antes do upload

**Performance:**
- Imagens grandes podem travar formulário
- Conversão base64 no cliente consome memória

## ⚙️ Decisões Técnicas

### Validações Implementadas
**Frontend (React):**
- Campos obrigatórios com *
- Formato email (regex)
- Telefone (máscara automática)
- Tamanho mensagem (1000 caracteres)
- Tipo/tamanho imagem


### Acessibilidade (A11y)
**Formulário:**
- Labels associados a inputs
- ARIA labels para campos
- Foco visual claro
- Mensagens de erro acessíveis

### UX/UI
- Formulário progressivo com feedback visual
- Mensagem de confirmação
- Carrossel editável via Site Editor
- Responsividade automática

**Breakpoints:**
- Mobile: 320px
- Tablet: 768px
- Desktop: 1024px

---

## 🎨 Demonstrações

### Site Editor - Carrossel
```json
{
  "bloco": "editable-carousel",
  "propriedades": [
    "showArrows: always",
    "showDots: always",
    "autoplay: true",
    "itemsPerPage: {desktop: 2, tablet: 1, phone: 1}"
  ]
}
```

---


## 📄 Licença
Desenvolvido para **albertosilva - VTEX IO App**

---

**Versão:** 0.0.4  
**Última atualização:** 2024-12-01  
**Compatibilidade:** VTEX IO React 3.x

