# JobWay - Recrutamento Inteligente

Uma plataforma de recrutamento inteligente que conecta profissionais qualificados com oportunidades de emprego no Canadá e outros países.

## 🚀 Sobre o Projeto

O JobWay é uma aplicação web completa para captação de leads profissionais, com foco em oportunidades internacionais. A versão HTML/CSS/JS mantém toda a funcionalidade da versão React, incluindo:

- Formulário completo de cadastro profissional
- Validação em tempo real
- Busca automática de CEP (Brasil)
- Integração com Google Sheets via Apps Script
- Design responsivo e moderno
- Animações suaves

## 📁 Estrutura do Projeto

```
jobway-html/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
└── README.md           # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica da página
- **CSS3**: Estilos modernos com Flexbox e Grid
- **JavaScript ES6+**: Lógica do formulário e interações
- **Google Apps Script**: Integração com Google Sheets
- **ViaCEP API**: Busca automática de endereços

## 🚀 Como Usar

### 1. Clonagem e Execução

```bash
# Clone o repositório
git clone <seu-repositorio>
cd jobway-html

# Abra o arquivo index.html no navegador
# Ou use um servidor local (recomendado)
python3 -m http.server 8000
# Acesse: http://localhost:8000
```

### 2. Funcionalidades

#### Formulário de Cadastro
- **Campos obrigatórios**: Nome, E-mail, WhatsApp, CEP, Cidade, Estado, Cargo, Experiência, Inglês, Habilidades
- **Validação automática**: Verificação em tempo real dos campos
- **Formatação automática**: WhatsApp e CEP são formatados automaticamente
- **Busca de CEP**: Preenche cidade e estado automaticamente

#### Integração com Google Sheets
Os dados são enviados automaticamente para uma planilha Google através do Apps Script.

## 🔗 Configuração do Google Apps Script

Para que o formulário funcione completamente, é necessário configurar a integração com Google Sheets:

### 1. Criar Planilha
- Acesse [sheets.google.com](https://sheets.google.com)
- Crie uma nova planilha
- Nomeie a aba como **"Profissionais"**

### 2. Configurar Headers
Na primeira linha, coloque estes headers exatamente:
```
Date | Nome | Email | WhatsApp | CEP | Cidade | Estado | Cargo | Experiencia | Habilidades | Ingles | Descricao | Interesse_Canada
```

### 3. Apps Script
- **Extensões > Apps Script**
- Cole o código do arquivo `GOOGLE_APPS_SCRIPT_SETUP.md`
- Execute `initialSetup`
- Publique como web app (acesso: qualquer pessoa)
- Copie a URL e atualize em `script.js`

📄 **[Ver guia completo](GOOGLE_APPS_SCRIPT_SETUP.md)**

## 🎨 Design e UX

- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Acessível**: Navegação por teclado e leitores de tela
- **Moderno**: Design clean com gradientes e sombras suaves
- **Interativo**: Animações suaves e feedback visual

## 🔧 Personalização

### Cores
As cores principais podem ser alteradas no arquivo `styles.css`:

```css
:root {
  --primary: #2563eb;
  --secondary: #1e40af;
  --accent: #f59e0b;
  --success: #10b981;
  --error: #dc2626;
}
```

### Google Apps Script
Para alterar o endpoint do Google Apps Script, modifique a URL no arquivo `script.js`:

```javascript
const response = await fetch('SUA_URL_DO_APPS_SCRIPT_AQUI', {
  method: 'POST',
  body: dataToSend,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});
```

## 📱 Seções da Página

1. **Navbar**: Navegação suave entre seções
2. **Hero**: Apresentação principal
3. **Jornada**: Processo de recrutamento
4. **Cidades**: Oportunidades por cidade
5. **Recursos**: Funcionalidades da plataforma
6. **Canadá**: Foco em oportunidades canadenses
7. **Estatísticas**: Números da plataforma
8. **Sobre**: Informações da empresa
9. **Formulário**: Cadastro profissional
10. **Footer**: Links e contato

## 🐛 Troubleshooting

### Formulário não envia
- Verifique se todos os campos obrigatórios estão preenchidos
- Confirme se o e-mail tem formato válido
- Verifique o console do navegador para erros

### CEP não funciona
- Certifique-se de que o CEP tem 8 dígitos
- Verifique a conexão com a internet
- A API do ViaCEP pode estar temporariamente indisponível

### Problemas de responsividade
- Use as ferramentas de desenvolvedor do navegador
- Teste em diferentes tamanhos de tela
- Verifique se o CSS está sendo carregado corretamente

## 📄 Licença

Este projeto é propriedade da JobWay. Todos os direitos reservados.

## 🤝 Contribuição

Para contribuir com melhorias:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📞 Suporte

Para suporte técnico ou dúvidas:
- E-mail: suporte@jobway.com
- WhatsApp: +55 11 99999-9999

---

**JobWay** - Conectando Talentos Globais 🚀