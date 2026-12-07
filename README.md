# 🚀 MyGoal

## 📱 Sobre o Aplicativo
O myGoal é uma aplicação  mobile que tem o objetivo de ajudar a organizar tarefas do dia a dia, criar hábitos novos, definir metas a serem alcançadas e monitorar comportamentos e vícios.

**Dashboard Diário ("Hoje"):**
  * **Contador de Dias Limpo (Quit Habits):** Cards visuais com cálculo de *streak* (dias consecutivos) sem praticar um vício, incluindo botão de reset em caso de recaída.
  * **Check-list de Hábitos (Build Habits):** Marcação diária de atividades positivas com contador de frequência.
* **Mural do Futuro ("Metas"):**
  * Cadastro de grandes objetivos categorizados (Idiomas, Carreira, Finanças, Saúde, Pessoal).
  * Visualização de progresso percentual por barra de avanço individual.
 
### 🔮 Funcionalidades Adicionais (Trabalhos Futuros)

* **Notificações Locais Agendadas:** Lembretes diários em horários específicos para realização de check-ins.
* **Vínculo Direto (Meta ↔ Hábito):** Conectar um hábito diário a uma meta específica para recalcular o progresso automaticamente conforme os hábitos são cumpridos.
* **Métricas & Gráficos Avançados:** Tela com relatórios de taxa de conclusão semanal e histórico de consistência.
* **Backup na Nuvem / Sincronização:** Integração com backend/database remoto (ex: Firebase ou Supabase) para autenticação de usuário e salvamento na nuvem.


### 📋 Checklist de Desenvolvimento

#### Checkpoint 1: Setup do Projeto & Layout das Telas (UI Estática)
- [x] Inicialização do projeto Expo com TypeScript e Expo Router
- [x] Configuração do Tailwind CSS / NativeWind (ou biblioteca de UI escolhida)
- [X] Estruturação das pastas do projeto (`app/`, `src/components`, `src/@types`)
- [X] Implementação da navegação.
- [x] Estruturação das pastas do projeto (`app/`, `src/components`, `src/@types`)
- [x] Implementação da navegação.
- [x] Construção da interface gráfica da **Tela Hoje** com dados simulados (*mock*)
  - [x] Cards de hábitos do tipo BUILD (check-list com contador)
  - [x] Cards de hábitos do tipo QUIT (contador de dias limpo)
- [x] Construção da interface gráfica da **Tela Metas**  com dados simulados
  - [x] Cards de metas com barras de progresso percentual
- [x] Modal/Formulário visual para cadastro de novos hábitos e metas

#### Checkpoint 2: Regras de Negócio & Gerenciamento de Estado
- [x] Definição completa das interfaces TypeScript (`Habit`, `Goal`, `HabitType`)
- [x] Gerenciamento de estado global/local (React State / Context API / Zustand)
- [x] Lógica de **Check-in diário** para hábitos BUILD (incrementar/manter streak)
- [x] Lógica de **Reset de recaída** para hábitos QUIT (reiniciar contador de dias limpo)
- [x] Lógica de **Atualização de progresso** das Metas (0 a 100%)
- [x] Algoritmo de cálculo de diferença de dias com base nas datas de check-in (`lastCheckedDate`)

#### Checkpoint 3: Persistência Local & Experiência do Usuário (UX)
- [x] Integração do `AsyncStorage` com o middleware `persist` do Zustand para salvar hábitos e metas localmente
- [x] Hidratação automática da store com os dados armazenados ao iniciar o aplicativo
- [x] Alerta de confirmação antes de resetar ou excluir hábitos/metas
- [x] Tratamento de telas vazias (*Empty States*) para metas e para cada tipo de hábito
- [x] Validação básica dos campos nos formulários de criação

#### Checkpoint Final: Refatoração, Testes & Documentação
- [x] Revisão e limpeza de código (remoção de logs e dados simulados)
- [x] Testes de funcionamento em dispositivo físico via Expo Go
- [x] Atualização final do `README.md` com capturas demonstrativas das telas
- [ ] Produção do vídeo/material de apresentação da disciplina


##  🖼️ Prototipação de Telas
Link: https://www.figma.com/make/kLMtydxK1Oze6cvkVd3vKw/Complete-the-task?code-node-id=0-6&p=f&t=XuRgYWmTgv9bf0jO-0&fullscreen=1

## 📱 Capturas de Tela

| Tela Hoje | Formulário de hábito |
| --- | --- |
| <img src="./assets/screenshots/tela-hoje.png" alt="Tela Hoje com hábitos e dias limpos" width="200"> | <img src="./assets/screenshots/formulario-habito.png" alt="Formulário para criar um hábito" width="200"> |

| Formulário de meta | Tela Metas |
| --- | --- |
| <img src="./assets/screenshots/formulario-meta.png" alt="Formulário para criar uma meta" width="200"> | <img src="./assets/screenshots/tela-metas.png" alt="Tela de metas e progresso" width="200"> |


##  🗃️ Modelagem do Banco
Aplicação vai utilizar o banco PostgreSQL do Supabase, e o backend vai ser por conta do próprio BAAS.

link da modelagem: https://dbdiagram.io/d/6aaad989af7c3b0bd1f96387


## Planejamento de sprints
* 16/09 a 27/09 cumprir todo o checkpoint 1. 
* 28/09 a 05/10 cumprir todo o checkpoint 2.
* 06/10 a 18/10 cumprir todo o checkpoint 3.
* 19/10 a 31/10 cumprir todo o checkpoint 4.




## 🛠️ Tecnologias Utilizadas

* **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
* **Framework Mobile:** [React Native](https://reactnative.dev/) / [Expo](https://expo.dev/)
* **Estilização:** [NativeWind / Tailwind CSS](https://www.nativewind.dev/) (ou Styled Components)
* **Navegação:** [React Navigation](https://reactnavigation.org/) (Bottom Tabs)
* **Persistência local:** AsyncStorage com o middleware `persist` do Zustand
* **Backend e banco de dados planejados:** Supabase (autenticação e sincronização na nuvem)

## Atualizações desde o último checkpoint
 * Estilizado as telas principais utilizando NativeWind e com a implementação de componentes reutilizaveis.
 * Dados Mocks inseridos nos conteudos das telas
 * ajustado Tab de navegação.
 * estilizado modal, ainda falta um selector, mas a principio o estilo não sera alterado.
 * implementado `toggleHabitForToday` (check-in diário com streak) e `registerRelapse` (reset de recaída) na store.
 * adicionado campo `best_streak` ao hábito, preservando o recorde mesmo após uma recaída.
 * telas separadas por tipo de hábito: carrossel de "dias limpos" mostra só vícios (`leave`) e a rotina diária mostra só hábitos a construir (`build`).
 * modal de criação agora se adapta ao tipo selecionado: seletor Construir/Deixar no topo quando é Hábito, campo de Prazo quando é Meta.
 * ajuste de cor do texto digitado nos inputs do formulário (estava preto sobre fundo escuro).
 * persistência local de metas e hábitos com Zustand `persist` e AsyncStorage; os dados são carregados ao iniciar a store.
 * progresso das metas pode ser aumentado ou diminuído em incrementos de 5%, respeitando os limites de 0% e 100%.
 * formulário cria metas e hábitos localmente; novas entradas são salvas pelo Zustand `persist` no AsyncStorage.
 * telas vazias informam quando não há metas, hábitos para construir ou hábitos para deixar cadastrados.

  



