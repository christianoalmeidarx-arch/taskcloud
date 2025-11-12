
# TaskCloud – App básico com framework web, banco de dados, API, nuvem, acessibilidade, versionamento e testes

Um CRUD de tarefas (To‑Do) em Flask que contempla:
- **Framework web** (Flask)
- **Banco de dados** (SQLite local, PostgreSQL em nuvem via `DATABASE_URL`)
- **Script web (JavaScript)** no frontend
- **Nuvem** (Procfile pronto para Render/Railway/Heroku)
- **Uso de API** REST (`/api/tasks`, `/api/stats`)
- **Acessibilidade** (HTML semântico, aria-live, navegação por teclado)
- **Controle de versão** (instruções Git)
- **Testes** com `pytest`
- **(Opcional) Análise de dados** em `/stats` usando Chart.js

## Como rodar localmente
```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python app.py
# Abra http://localhost:5000
```

## Executar testes
```bash
pytest -q
```

## Variáveis de ambiente
- `DATABASE_URL` (opcional): ex. `postgresql://usuario:senha@host:5432/db`.
  - Render às vezes fornece `postgres://` – o app converte automaticamente para `postgresql://`.

## Deploy (exemplo Render)
1. Suba este projeto para um repositório Git.
2. Crie um serviço Web no Render apontando para o repo.
3. Adicione um banco PostgreSQL no Render e copie a `DATABASE_URL` para o Web Service.
4. *Build command*: `pip install -r requirements.txt`
5. *Start command*: já definido no **Procfile** como `gunicorn app:app`.

## Rotas principais
- `GET /api/tasks` – lista tarefas
- `POST /api/tasks` – cria (JSON: `title`, `description`)
- `PUT /api/tasks/<id>` – atualiza (`title`, `description`, `completed`)
- `DELETE /api/tasks/<id>` – remove
- `GET /api/stats` – métricas (total, concluídas, pendentes, tempo médio para concluir)

## Acessibilidade
- Formulário com `label` associado, `aria-required`.
- Região de status com `role="status"` e `aria-live="polite"`.
- Componentes navegáveis por teclado.

## Licença
MIT
