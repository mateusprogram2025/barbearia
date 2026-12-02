# Website premium para barbearia

Base inicial em React + TypeScript + Vite, com identidade escura, cena procedural em Three.js/React Three Fiber, animações, galeria com lightbox e fluxo visual de agendamento.

## Executar localmente

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Personalização obrigatória antes de publicar

1. Edite `src/data/siteConfig.ts`: nome oficial, WhatsApp, endereço, Instagram e horários.
2. Substitua as imagens demonstrativas por fotografias reais e autorizadas da barbearia.
3. Atualize os serviços, preços e durações. Os preços atuais são marcadores de conteúdo a definir; durações são exemplos técnicos.
4. Cadastre os profissionais reais e os horários de funcionamento.
5. Revise a identidade visual com a marca e as informações oficiais.

## Agendamento

O formulário está em **modo de demonstração**: permite percorrer as etapas, mas não reserva nem envia um horário. Ele só informa a etapa de integração; não apresenta uma solicitação como confirmada.

O arquivo `src/lib/booking.ts` contém o início da camada Supabase. O esquema opcional em `supabase/migrations/001_booking_schema.sql` cria tabelas e uma constraint PostgreSQL contra sobreposição de reservas ativas do mesmo profissional. A consulta de disponibilidade em tempo real, administração de agenda, autenticação da equipe, notificações, expiração de pendências e proteção anti-spam ainda precisam ser implementadas e testadas antes de ativar reservas reais.

Para preparar o Supabase, execute a migration no SQL Editor, cadastre serviços/profissionais/horários reais e copie `.env.example` para `.env.local`. Nunca exponha a chave `service_role` no frontend.

## Estrutura

- `src/App.tsx`: página e seções do site.
- `src/components/ScissorScene.tsx`: cena tridimensional procedural.
- `src/components/BookingModal.tsx`: fluxo visual de agendamento.
- `src/data/siteConfig.ts`: conteúdo editável.
- `src/lib/booking.ts`: camada inicial Supabase.
- `supabase/migrations`: estrutura inicial do banco.

## Limitações desta entrega

Esta é uma base de desenvolvimento, não uma implantação pronta para clientes. Não há dados oficiais da barbearia, integração ativa com agenda, painel administrativo ou deploy configurado. Esses pontos dependem do repositório correto, das informações da empresa e das credenciais do serviço escolhido.
