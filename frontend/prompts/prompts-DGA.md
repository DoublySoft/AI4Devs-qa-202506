# Prompt QA Cypress Implementation

Implementar pruebas E2E con Cypress para verificar los siguientes escenarios en la página de posición:

1. Carga de la Página de Position
2. Cambio de Fase de un Candidato mediante Drag & Drop

## Estructura del Proyecto Identificada

### Frontend Components

- PositionDetails.js - Componente principal de la página de posición
- StageColumn.js - Columnas de fases con react-beautiful-dnd
- CandidateCard.js - Tarjetas de candidatos arrastrables
- Positions.tsx - Lista de posiciones

### API Endpoints

- GET /positions/{id}/interviewFlow - Obtiene flujo de entrevistas
- GET /positions/{id}/candidates - Obtiene candidatos por posición
- PUT /candidates/{id} - Actualiza fase del candidato
