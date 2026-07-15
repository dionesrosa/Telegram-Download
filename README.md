# Telegram Download

Userscript para o Telegram Web desenvolvido por Diones Souza com Tampermonkey.

[![Licença MIT](https://img.shields.io/badge/licença-MIT-green)](LICENSE)
[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-suportado-orange)](https://www.tampermonkey.net/)

[![Instalar](https://img.shields.io/badge/Instalar-Userscript-blue?style=for-the-badge&logo=Tampermonkey)](https://raw.githubusercontent.com/dionesrosa/Telegram-Download/main/dist/Telegram-Download.user.js)

---

## ✨ O que o script faz

Este userscript permite baixar mídia e conteúdo de mensagens no Telegram Web de forma prática, incluindo suporte a downloads em lote a partir de mensagens selecionadas.

## 🔧 Funcionalidades

- Adiciona um botão de download no menu de contexto das mensagens
- Permite baixar várias mídias de uma vez
- Usa o gerenciador de download do Telegram quando disponível
- Funciona no Telegram Web com o fluxo de mensagens atual

## 🚀 Instalação

1. Instale a extensão [Tampermonkey](https://www.tampermonkey.net/) no navegador.
2. Instale o userscript disponível no link acima.
3. Acesse o Telegram Web normalmente.

## 🖱️ Como usar

Clique com o botão direito em uma mensagem com mídia e escolha a opção de download. Para downloads em lote, selecione as mensagens desejadas e use o botão de download em lote.

## 🛠️ Compilação com userscript-builder

Esta seção é destinada a desenvolvedores que quiserem gerar e publicar o userscript localmente.

O [userscript-builder](https://github.com/dionesrosa/userscript-builder) lê os metadados do arquivo [userscript.config.json](userscript.config.json), usa a entrada principal em [src/index.js](src/index.js) e gera o arquivo final com o cabeçalho do Tampermonkey automaticamente.

### Comandos mais usados

- `usb build` — gera o arquivo final em `dist/`
- `usb release patch|minor|major` — atualiza a versão e cria um release
- `usb publish` — publica o build no GitHub Releases

> Para quem apenas vai usar o script, o fluxo mais simples é instalar o userscript diretamente pelo link de instalação acima.

## 🧩 Estrutura do projeto

- [src/index.js](src/index.js): lógica principal do userscript
- [userscript.config.json](userscript.config.json): metadados e configuração do build

## 👤 Autor

Diones Souza

## 📜 Licença

MIT
