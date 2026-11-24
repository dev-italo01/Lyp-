<div align="center">

# LyP

**Reserve, abra e acompanhe sua lavagem pelo celular.**

Protótipo interativo para uma lavanderia self-service com 6 máquinas: 3 secadoras e 3 lavadoras.

![Fase](https://img.shields.io/badge/fase-1%20em%20andamento-FFC93C?style=for-the-badge&labelColor=0E2A47)
![React Native](https://img.shields.io/badge/React%20Native-Expo-19B6C9?style=for-the-badge&labelColor=0E2A47)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&labelColor=0E2A47)
![Plataformas](https://img.shields.io/badge/Android%20%7C%20iOS-0E2A47?style=for-the-badge)

</div>

---

## O que é

O cliente vê o status das máquinas em tempo real, reserva uma delas, abre a porta pelo celular e recebe um aviso quando as roupas ficam prontas. Sem fila, sem chave e sem ficar olhando o relógio.

> **Estado atual:** o app está em modo de demonstração com dados simulados. Ainda não se conecta a contas, sensores, trancas, notificações ou reservas reais.

## Destaques

- 🧺 **Ambiente da lavanderia no celular:** secadoras em cima e lavadoras embaixo, com estados ilustrativos.
- 🔒 **Abertura pelo celular:** prevista para uma etapa futura, condicionada à proximidade e à integração com a tranca.
- 📲 **Reserva ou QR Code:** reservar com antecedência ou ler o QR Code da máquina ao chegar.
- ⏱️ **Tempo restante:** previsto para quando os sensores detectarem o início e o fim do ciclo.
- 🔔 **Avisos:** previstos para uma etapa futura, após integração de notificações.
- 🧭 **Minhas máquinas:** tudo o que o cliente reservou ou está usando, em uma aba só.
- 📊 **Tela da CEO:** extrato por período, painel das máquinas e gestão de usuários.

## Como funciona

```mermaid
flowchart LR
  A["Login ou cadastro"] --> B["Início: ver as máquinas"]
  B --> C{"Máquina livre?"}
  C -- Sim --> D["Reservar ou ler o QR Code"]
  C -- Não --> E["Ativar aviso de máquina livre"]
  D --> F["Chegar perto e tocar em Abrir"]
  F --> G["A tranca libera a porta"]
  G --> H["Ciclo começa e a contagem aparece no app"]
  H --> I["Aviso: roupas prontas"]
  I --> J["Retirar as roupas"]
```

### Visão geral do sistema

```mermaid
flowchart TB
  APP["App LyP no celular"] <--> SRV["Servidor na nuvem"]
  APP -. "Bluetooth" .-> ESP["Placa na máquina"]
  ESP --> SENS["Sensores de vibração e de porta"]
  ESP --> LOCK["Tranca externa"]
  ESP <--> SRV
  QR["QR Code da máquina"] --> SITE["Página de suporte"]
  QR --> APP
```

## Status das máquinas

| Status | Significado |
|---|---|
| 🟢 Livre | Pode ser reservada ou usada na hora |
| 🟡 Reservada | Alguém reservou e está a caminho |
| 🔵 Em uso | Ciclo em andamento, com tempo restante |
| 🟣 Aguardando retirada | Ciclo terminou e as roupas ainda estão na máquina |
| ⚪ Fora de serviço | Em manutenção |

## Telas

<!--
Para mostrar as telas aqui:
1. Tire prints do app no celular.
2. Salve em docs/images com os nomes: login.png, inicio.png, minhas-maquinas.png, perfil.png
3. Apague esta linha e a última linha deste comentário.

| Login | Início | Minhas máquinas | Perfil |
|---|---|---|---|
| <img src="docs/images/login.png" width="180"> | <img src="docs/images/inicio.png" width="180"> | <img src="docs/images/minhas-maquinas.png" width="180"> | <img src="docs/images/perfil.png" width="180"> |
-->

## Roadmap

### Fase 1: aplicativo com dados simulados
- [x] Login, cadastro e recuperação de senha
- [x] Ambiente da lavanderia com as 6 máquinas
- [x] Barra inferior: Minhas máquinas, Início e Perfil
- [x] Detalhe da máquina
- [ ] Validação no celular e ajustes visuais

### Fase 2: servidor e tempo real
- [ ] Contas e login de verdade
- [ ] Reservas e regras de faltas
- [ ] Status das máquinas em tempo real
- [ ] Notificações

### Fase 3: hardware
- [ ] Placa com sensor de vibração e sensor de porta
- [ ] Tranca externa com abertura por Bluetooth
- [ ] Testes em uma máquina real

### Fase 4: acabamento
- [ ] QR Code e página de suporte
- [ ] Tela da CEO
- [ ] Ajustes finais e publicação nas lojas

> As fases 1, 2 e 4 vêm primeiro, com sensor e tranca simulados. A fase 3 começa quando o hardware estiver disponível.

<details>
<summary><strong>Regras principais do sistema</strong></summary>

- A reserva dura até 15 minutos. Se a tranca não for aberta nesse tempo, a reserva expira.
- Cada usuário pode ter no máximo uma reserva ativa por vez. Usar uma máquina presencialmente não impede o uso simultâneo de outras máquinas livres.
- Ao abrir a tranca, a reserva é cumprida e a máquina passa a "Em uso". Se o ciclo não começar em 3 minutos depois que a porta fechar, a máquina volta a ficar livre, sem falta.
- O acesso presencial por QR Code dura 5 minutos e não conta falta.
- Cancelamento tardio ou reserva não usada contam como falta, com bloqueios temporários progressivos.
- Depois do fim do ciclo, o dono das roupas tem 5 minutos de tolerância. Ao abrir a máquina para retirar, ele tem uma janela de 3 minutos para reabrir, se precisar.
- Cada máquina tem sempre um único responsável.

</details>

## Tecnologias

| Parte | Tecnologia |
|---|---|
| Aplicativo | React Native, Expo e TypeScript |
| Servidor e banco | Supabase (Fase 2) |
| Placas nas máquinas | ESP32 em C++ (Fase 3) |
| Comunicação com a tranca | Bluetooth de baixa energia |
| Página de suporte | HTML, CSS e JavaScript (Fase 4) |

## Estrutura do repositório

```
lyp/
├── app/            aplicativo (React Native + Expo)
│   ├── App.tsx
│   └── src/        telas, componentes, dados e navegação
├── backend/        servidor e banco (Fase 2)
├── firmware/       código das placas das máquinas (Fase 3)
├── support-site/   página de suporte do QR Code (Fase 4)
└── docs/           documentação e decisões do projeto
```

## Como rodar o aplicativo

Requisitos: Node.js (versão LTS) e o aplicativo **Expo Go** no celular.

```bash
cd app
npm install
npx expo start
```

Leia o QR Code do terminal com o Expo Go, com o celular na mesma rede Wi-Fi do computador.

Na demonstração, é possível explorar a reserva, o uso presencial e os estados das máquinas. Essas ações alteram apenas o estado temporário em memória e são reiniciadas ao recarregar o app. O contador de ciclo, a expiração automática da reserva, a proximidade e a abertura da porta não são simulados.

## Documentação

O documento de escopo fica na pasta [`docs/`](docs/).

## Convenção de commits

| Prefixo | Uso |
|---|---|
| `feat:` | nova função |
| `fix:` | correção |
| `docs:` | documentação |
| `chore:` | ajustes gerais |
