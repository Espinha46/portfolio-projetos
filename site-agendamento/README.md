# Studio Jacarandá (site modelo com agendamento)

Site modelo de um salão **fictício**. A ideia é mostrar um site de prestador de serviço que vai além da vitrine: o cliente escolhe tudo sozinho e o pedido chega pronto no WhatsApp.

## O que tem
- Serviços com preço e duração
- Agendamento em 5 etapas: serviço, profissional (só aparece quem faz aquele serviço), dia, horário e dados
- Só mostra os dias em que o salão abre e os horários em que o serviço inteiro cabe antes de fechar
- Horário que já passou ou que está ocupado aparece riscado
- Validação de nome e telefone, e mensagem montada pro WhatsApp
- Menu sanduíche no celular e botão fixo de WhatsApp
- Só HTML, CSS e JavaScript

## Observação
Os horários ocupados são simulados no `script.js` (o mesmo dia sempre dá o mesmo resultado). Num sistema de verdade, isso viria de um banco de dados ou do Google Agenda do salão.

## Como rodar
Baixe a pasta e abra o `index.html` no navegador. Serviços, equipe, horário de funcionamento e o número de WhatsApp ficam no começo do `script.js`.
