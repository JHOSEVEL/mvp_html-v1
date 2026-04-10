# Configuração do Google Apps Script - JobWay

## 📋 Código Corrigido do Apps Script

Aqui está o código corrigido do Google Apps Script (corrigido o erro de digitação):

```javascript
const sheetName = 'Profissionais'
const scriptProp = PropertiesService.getScriptProperties()

function initialSetup() {
  const activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet()
  scriptProp.setProperty('key', activeSpreadsheet.getId())
}

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.tryLock(10000)

  try {
    const doc = SpreadsheetApp.openById(scriptProp.getProperty('key'))
    const sheet = doc.getSheetByName(sheetName)

    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
    const nextRow = sheet.getLastRow() + 1

    const newRow = headers.map(function(header) {
      return header === 'Date' ? new Date() : e.parameter[header]
    })

    sheet.getRange(nextRow, 1, 1, newRow.length).setValues([newRow])

    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success', 'row': nextRow }))
      .setMimeType(ContentService.MimeType.JSON)
  }

  catch (e) {
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'error': e }))
      .setMimeType(ContentService.MimeType.JSON)
  }

  finally {
    lock.releaseLock()
  }
}
```

## 🛠️ Como Configurar

### 1. Criar a Planilha do Google Sheets

1. Acesse [sheets.google.com](https://sheets.google.com)
2. Crie uma nova planilha
3. Nomeie a aba como **"Profissionais"** (exatamente como definido no código)

### 2. Configurar os Headers (Primeira Linha)

Na primeira linha da planilha "Profissionais", coloque exatamente estes headers na ordem mostrada:

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Date | Nome | Email | WhatsApp | CEP | Cidade | Estado | Cargo | Experiencia | Habilidades | Ingles | Descricao | Interesse_Canada |

**IMPORTANTE:** Os headers devem corresponder exatamente aos nomes mapeados no JavaScript:
- `Nome` (não `nome`)
- `Email` (não `email`)
- `WhatsApp` (não `whatsapp`)
- `CEP` (não `cep`)
- `Cidade` (não `cidade`)
- `Estado` (não `estado`)
- `Cargo` (não `cargo`)
- `Experiencia` (não `experiencia`)
- `Habilidades` (não `habilidades`)
- `Ingles` (não `ingles`)
- `Descricao` (não `descricao`)
- `Interesse_Canada` (não `canada`)

### 3. Configurar o Google Apps Script

1. Na planilha, vá em **Extensões > Apps Script**
2. Cole o código corrigido acima
3. Execute a função `initialSetup` uma vez (para salvar o ID da planilha)
4. Publique o script:
   - **Implantar > Nova implantação**
   - Tipo: **Aplicativo da Web**
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
5. Copie a URL da implantação

### 4. Atualizar o JavaScript do Formulário

No arquivo `script.js`, substitua a URL do fetch pela sua URL do Apps Script:

```javascript
const response = await fetch('SUA_URL_DO_APPS_SCRIPT_AQUI', {
  method: 'POST',
  body: dataToSend,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});
```

## 🧪 Teste

1. Abra o `index.html` no navegador
2. Preencha o formulário completamente
3. Clique em "CRIAR MEU PERFIL"
4. Verifique se os dados aparecem na planilha do Google Sheets

## 🔍 Campos do Formulário

O formulário envia os seguintes campos mapeados:

- `nome` → `Nome`
- `email` → `Email`
- `whatsapp` → `WhatsApp`
- `cep` → `CEP`
- `cidade` → `Cidade`
- `estado` → `Estado`
- `cargo` → `Cargo`
- `experiencia` → `Experiencia`
- `habilidades` → `Habilidades`
- `ingles` → `Ingles`
- `descricao` → `Descricao`
- `canada` → `Interesse_Canada` (Sim/Não)

## 🚨 Troubleshooting

### Erro: "Script não encontrado"
- Verifique se a URL do Apps Script está correta
- Certifique-se de que o script está publicado e acessível

### Dados não aparecem na planilha
- Verifique se os headers na planilha estão exatamente como especificado
- Confirme se executou `initialSetup` no Apps Script
- Verifique o console do navegador para erros

### Erro de CORS
- O Apps Script deve estar configurado para permitir acesso de qualquer pessoa
- Certifique-se de que está usando `mode: 'no-cors'` no fetch (embora tenhamos mudado para processar a resposta JSON)

## 📊 Estrutura Esperada da Planilha

Após alguns cadastros, sua planilha deve ficar assim:

| Date | Nome | Email | WhatsApp | CEP | Cidade | Estado | Cargo | Experiencia | Habilidades | Ingles | Descricao | Interesse_Canada |
|------|------|-------|----------|-----|--------|--------|-------|-------------|-------------|--------|-----------|------------------|
| 2024-01-15 10:30:00 | João Silva | joao@email.com | 11999999999 | 88000000 | Florianópolis | SC | Desenvolvedor | Pleno | JavaScript, React | Intermediario | Desenvolvedor fullstack | Sim |

---

**Nota:** O campo `Date` é automaticamente preenchido com a data/hora do envio pelo Apps Script.