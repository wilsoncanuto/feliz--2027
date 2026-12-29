Feliz 2027 — Um Novo Tempo com Deus

Site comemorativo de Ano Novo com uma mensagem cristã de fé, esperança e gratidão. O projeto foi desenvolvido com **HTML, CSS e JavaScript puro**, sem frameworks ou dependências de instalação.

✨ Funcionalidades

- Layout responsivo para celulares, tablets, notebooks e desktops.
- Cenário visual de cidade em camadas, céu estrelado e efeitos de fogos acionados pelo visitante.
- Menu de navegação com suporte a toque, mouse e teclado.
- Contagem regressiva para a chegada de 2027.
- Mensagens bíblicas com opção de receber outro versículo.
- Seção de oração com botão “Amém!”.
- Controles independentes para música de fundo e sons dos fogos.
- Compartilhamento da mensagem usando os recursos disponíveis no dispositivo.
- Ajustes de desempenho para telas menores e aparelhos com menos recursos.
- Respeito à preferência do sistema por redução de movimento.
- Cache básico para permitir a abertura de páginas já armazenadas quando o site estiver offline.

 📁 Estrutura do projeto

```text
feliz-2027-otimizado/
├── index.html              # Estrutura e conteúdo da página
├── style.css               # Estilos, animações e responsividade
├── script.js               # Menu, contador, áudio e efeitos visuais
├── service-worker.js       # Cache básico para uso offline
├── manifest.webmanifest    # Configurações para instalação como aplicativo
├── favicon.svg             # Ícone da página
├── README.md               # Documentação do projeto
└── audio/
    ├── musica.mp3          # Música de fundo (arquivo não incluído)
    └── fogos.mp3           # Som dos fogos (arquivo não incluído)
```

> Áudios: a pasta `audio` é entregue sem arquivos MP3. Para habilitar os controles de som, adicione seus próprios arquivos com os nomes exatos `musica.mp3` e `fogos.mp3` dentro dessa pasta. Se não adicionar os arquivos, o restante do site continua funcionando normalmente.

 🚀 Como executar localmente

1. Baixe e extraia o arquivo ZIP do projeto.
2. Abra a pasta `feliz-2027-otimizado`.
3. Abra `index.html` em um navegador atualizado.

A página e os recursos principais podem ser visualizados localmente. O **service worker e o cache offline funcionam quando o projeto é servido por `localhost` ou publicado em HTTPS; abrir o HTML diretamente pelo protocolo `file://` não ativa esse recurso.

Executar com um servidor local (opcional)

Se tiver Python instalado, abra o terminal dentro da pasta do projeto e execute:

```bash
python -m http.server 8000
```

Depois, acesse no navegador:

```text
http://localhost:8000
```


⚡ Otimizações aplicadas

- Redução da quantidade de elementos e partículas em dispositivos menores ou com menor capacidade de processamento.
- Animação do céu limitada em frequência e pausada quando a aba fica oculta.
- Fogos executados sob solicitação, em vez de disparos automáticos contínuos.
- Limpeza das partículas dos fogos ao ocultar a página.
- Uso de `preload="none"` nos áudios para evitar carregamento antecipado desnecessário.
- Regras CSS específicas para telas pequenas, telas estreitas e orientação horizontal.
- Efeitos de movimento reduzidos quando o sistema operacional solicita essa preferência.

 🛠️ Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, media queries e animações)
- JavaScript (ES6+)
- Canvas 2D
- Web Share API e Clipboard API, quando suportadas pelo navegador
- Service Worker e Web App Manifest

 📝 Personalização

- Textos e conteúdo: edite o arquivo `index.html`.
- Cores, fontes e aparência: edite o arquivo `style.css`.
- Interações, contador e efeitos: edite o arquivo `script.js`.
- Nome e aparência de instalação: edite `manifest.webmanifest`.
- Cache offline: edite `service-worker.js`. Ao alterar os arquivos publicados, atualize o nome/versão do cache (`CACHE_NAME`) para que os navegadores renovem os arquivos armazenados.
- Áudios: coloque os arquivos MP3 indicados na pasta `audio`.

 ♿ Acessibilidade e compatibilidade

O projeto inclui idioma `pt-BR`, meta viewport, rótulos para controles, link para pular ao conteúdo, estados ARIA no menu e destaque de foco para navegação por teclado. O layout foi preparado para diferentes larguras de tela e navegadores modernos. Recursos como compartilhamento nativo dependem do suporte do navegador e do dispositivo.
