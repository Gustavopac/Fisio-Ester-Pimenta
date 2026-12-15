# Site Dra. Ester Pimenta — Fisioterapia Pélvica

Site institucional estático (HTML, CSS e JavaScript puro), em português, com foco em agendamento e experiência mobile. Não precisa de npm, React, banco de dados ou build.

## Abrir no VS Code
1. Extraia o ZIP e abra a pasta `ester-pimenta-site` no VS Code (File > Open Folder).
2. Abra `index.html` pelo navegador ou use a extensão Live Server (clique direito > Open with Live Server).
3. Edite e salve os arquivos. Para publicação, envie todo o conteúdo da pasta, preservando a subpasta `assets/`.

## Arquivos
- `index.html`: conteúdo, seções, títulos e metadados básicos de SEO.
- `style.css`: layout, responsividade e cores (variáveis no início do arquivo).
- `config.js`: WhatsApp, Instagram, registro profissional, logo, foto e clínicas.
- `script.js`: menus, links de agendamento e cartões das unidades.
- `assets/`: ilustrações vetoriais originais e logos oficiais (três versões), todos locais.
- `privacidade.html`: texto preliminar de privacidade, a revisar com a configuração real de hospedagem.

## Personalize antes de publicar
- Logo oficial: `assets/logos/marrom.png` está ativa. As versões `dourada.png` e `cinza.png` também estão incluídas. Para alternar, edite `logo` em `config.js`. O favicon utiliza a versão marrom.
- Foto: coloque uma foto profissional autorizada em `assets/ester.jpg` e altere `foto` no `config.js`. Ela substituirá automaticamente a ilustração da abertura.
- Unidades: confirme Fisiocentro, o endereço e o vínculo atual. A segunda clínica está cadastrada como Unidade Novo Eldorado, Rua Ipuera, 969, Novo Eldorado, Contagem/MG, CEP 32341-240. Confirme o nome comercial, caso deseje exibi-lo.
- Registro profissional: confira o número, o sufixo e a região do CREFITO. Atualize também as duas referências de fallback no HTML se necessário.
- Revise os textos de apresentação, as áreas de atuação e o FAQ com a própria profissional. Os serviços são exemplos gerais de indicações da fisioterapia pélvica; não foram confirmados no Instagram. Não há depoimentos fictícios nem promessa de resultados.
- Instagram: o acesso às publicações foi bloqueado na consulta, portanto o design é uma proposta editorial (rosa queimado, creme, terracota e verde suave), não uma reprodução da identidade do perfil.
- Confirme a política de privacidade conforme a hospedagem, eventual analytics e fluxo de atendimento. O projeto não tem analytics e não coleta dados por formulário próprio. Fontes externas são opcionais: remova as três tags de Google Fonts para usar fontes locais do sistema.
- Após publicar, configure domínio, HTTPS e Google Search Console; acrescente a URL canônica e metadados de compartilhamento com uma foto autorizada. A estrutura básica de SEO já está presente, mas não garante posição no Google.

## Referências públicas consultadas
- https://fisio-centro.com/ — lista Dra. Ester Pimenta, fisioterapeuta pélvica, CREFITO 435654 (resultado indexado).
- https://clinicafisiocentro.com.br/ — endereço da Fisiocentro, Avenida José Faria da Rocha, 4408, Eldorado, Contagem/MG.
- https://www.instagram.com/fisio.esterpimenta/ — perfil informado; publicações indisponíveis durante a consulta.

## Alterações da versão 2 (15/12/2026)
- Convênios confirmados pela imagem fornecida: Bradesco Saúde, SulAmérica Saúde, CASSI, Cemig Saúde, COPASS Saúde, IPSM e Unimed. As marcas são apresentadas por seus nomes; confirme cobertura e unidade antes de agendar.
- Avaliações: perfil do Google correspondente ao telefone e endereço da profissional, nota 5,0 e 40 avaliações na consulta de 15/12/2026. O link usa o Place ID ChIJ4fp9aIOVpgARDUIa1uLJFxE. A nota e a quantidade são estáticas e devem ser atualizadas em `config.js`.
- Depoimentos: a Resolução COFFITO 532/2021 exige autorização prévia por TCLE para republicar textos autênticos de pacientes, mesmo que tenham sido postados publicamente. Por isso o site não reproduz comentários individuais. Para adicionar avaliações autorizadas, preencha o array `depoimentos` em `config.js` com `texto`, `autor` (somente se a identificação for autorizada) e `data` (data de coleta). O bloco aparece automaticamente. Não use promessas de resultado. Referência: https://www.coffito.gov.br/nsite/?p=18762

## Links
WhatsApp: https://wa.me/5531975151524 (mensagem pré-preenchida pelo JavaScript).
Instagram: https://www.instagram.com/fisio.esterpimenta/

## Alteração da versão 3
- Endereço da segunda unidade informado pelo usuário, link do Google Maps por endereço e agendamento específico pelo WhatsApp. Restante do projeto preservado.

## Alteração da versão 4
- Sete logos dos convênios extraídas da arte enviada pela profissional e salvas individualmente em `assets/convenios/` como PNG transparente. São recortes da arte fornecida, não arquivos vetoriais oficiais. Se obtiver versões de alta resolução autorizadas, substitua os PNGs mantendo os nomes. Os nomes dos planos continuam visíveis e a consulta de cobertura permanece.
- O restante do site, incluindo os endereços das duas unidades, foi preservado.
