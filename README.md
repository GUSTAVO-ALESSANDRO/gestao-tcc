# Sistema de Gestão de TCCs

Aplicação web para consultar a estrutura acadêmica, acompanhar Trabalhos de Conclusão de Curso (TCCs) e visualizar indicadores. O projeto foi desenvolvido na disciplina **GAC116 - Programação Web**, da Universidade Federal de Lavras (UFLA). O trabalho do grupo consiste no desenvolvimento do frontend e sua integração com uma API REST existente, disponibilizada pelo professor.

## Autores

| Nome | GitHub |
| --- | --- |
| Caio Bueno Finocchio Martins | [CaioBFM](https://github.com/CaioBFM) |
| Diego Alves de Oliveira | [diego-codev](https://github.com/diego-codev) |
| Gustavo Alessandro de Souza Sabino | [GUSTAVO-ALESSANDRO](https://github.com/GUSTAVO-ALESSANDRO) |

## Tecnologias

- **Frontend:** JavaScript, React, Next.js, Bootstrap, Font Awesome, Axios, Chart.js e react-chartjs-2. ESLint é usado para análise estática.
- **Backend:** Python, Django 6, Django REST Framework, django-cors-headers, django-filter e SQLite.

## Funcionalidades

- **Alunos e professores:** listagem com busca, filtros, paginação, ordenação e exportação CSV; detalhes com curso ou departamento e TCCs vinculados.
- **Estrutura acadêmica:** listagem, busca e detalhes de cursos, departamentos e unidades acadêmicas, incluindo a relação entre departamentos e unidades.
- **TCCs:** listagem, busca por título e pessoas relacionadas, filtro por status, paginação, cadastro e edição, alteração de status e upload, visualização e download de PDF. Os detalhes ligam a aluno, orientador e coorientador quando há identificadores disponíveis.
- **Dashboard:** indicadores e gráficos de TCCs por status, orientador, curso e tipo.
- **Interface:** página inicial com atalhos, navegação responsiva e temas claro e escuro com persistência local.

As listagens oferecem estados de carregamento, erro e ausência de resultados. A API do backend fornece os dados e o banco SQLite; os dados iniciais de demonstração são criados por `backend/load.py`.

## Pré-requisitos

- [Git](https://git-scm.com/downloads).
- [Python 3.12, 3.13 ou 3.14](https://www.python.org/downloads/), compatível com Django 6.
- [Node.js 24 LTS](https://nodejs.org/en/download) e npm, incluído na instalação do Node.js.

O SQLite usa um arquivo local e não exige instalação de servidor de banco de dados.

## Instalação e execução

### 1. Obtenha o projeto

```bash
git clone https://github.com/GUSTAVO-ALESSANDRO/gestao-tcc.git
cd gestao-tcc
```

### 2. Configure as variáveis de ambiente

Crie o `.env` da raiz a partir do exemplo.

Linux/macOS:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

No `.env`, substitua `DJANGO_SECRET_KEY=chave-secreta` por uma chave aleatória para desenvolvimento. Não use nem compartilhe uma chave real no repositório. O exemplo habilita `DJANGO_DEBUG=true` e limita hosts e origens CORS ao ambiente local. O Django carrega essas variáveis a partir do `.env` da raiz.

O Next.js precisa da variável no diretório `frontend`. Crie `frontend/.env.local` com:

```dotenv
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

O endereço deve corresponder ao servidor Django local. `.env` e `.env.local` são ignorados pelo Git.

### 3. Prepare o backend

No primeiro terminal:

```bash
cd backend
python -m venv venv
```

Ative o ambiente virtual:

```bash
# Linux/macOS
source venv/bin/activate
```

```powershell
# Windows PowerShell
.\venv\Scripts\Activate.ps1
```

```bat
:: Windows Prompt de Comando
venv\Scripts\activate.bat
```

Instale as dependências e prepare o banco:

```bash
python -m pip install -r requirements.txt
python manage.py migrate
python load.py
```

Execute `load.py` apenas ao configurar pela primeira vez ou quando quiser recriar os dados de demonstração: o script apaga registros existentes de TCCs, alunos, professores, cursos, departamentos e unidades acadêmicas antes de popular o banco.

Inicie a API:

```bash
python manage.py runserver
```

API: [http://127.0.0.1:8000/api/](http://127.0.0.1:8000/api/).

### 4. Prepare e inicie o frontend

Abra um segundo terminal na raiz do projeto:

```bash
cd frontend
npm ci
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000). Os dois terminais devem permanecer abertos para o sistema funcionar.

### Execuções posteriores

Não é preciso repetir a instalação, as migrações ou `load.py`. Em um terminal, inicie o backend:

```bash
cd backend
```

Ative o ambiente virtual com o comando correspondente ao seu sistema operacional, indicado acima, e execute:

```bash
python manage.py runserver
```

Em outro terminal:

```bash
cd frontend
npm run dev
```

### Validação do frontend

Na pasta `frontend`, os comandos disponíveis são:

```bash
npm run lint
npm run build
```

## Estrutura do projeto

```text
gestao-tcc/
├── backend/
│   ├── core/                 # Modelos, API e migrações Django
│   ├── tcc_project/          # Configurações e rotas do Django
│   ├── load.py               # Dados iniciais de demonstração
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/app/              # Páginas e rotas Next.js
│   ├── src/components/       # Componentes da interface
│   ├── src/services/         # Integração com a API
│   ├── src/lib/              # Cliente Axios e utilitários
│   ├── package.json
│   └── package-lock.json
├── .env.example
└── README.md
```

Frontend e backend são aplicações separadas. O frontend organiza as rotas em `src/app`, os componentes em `src/components` e as chamadas à API em `src/services`. Os serviços utilizam Axios para comunicação HTTP com a API REST, que envia e recebe JSON. O envio de arquivos PDF usa `multipart/form-data`.

## Créditos e referências

O backend foi fornecido pelo professor como material acadêmico e não foi desenvolvido pelos integrantes. Ele foi incorporado ao repositório para facilitar a instalação e execução do sistema completo. Seu README e sua licença originais estão preservados em `backend/`. Foram aplicadas pequenas adaptações de segurança às configurações locais: chave secreta e depuração por variáveis de ambiente, além de hosts e origens CORS restritos.

- [Backend original da disciplina](https://github.com/ufla-prog-web/projeto-gestao-tccs)
- [Material sobre Django REST Framework](https://github.com/ufla-prog-web/aula-djangorest-01)
