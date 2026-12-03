# Sistema de Gestão de TCCs

Sistema web para consultar informações acadêmicas e acompanhar Trabalhos de Conclusão de Curso (TCCs), desenvolvido na disciplina **GAC116 - Programação Web**, da Universidade Federal de Lavras (UFLA).

O trabalho do grupo consiste no desenvolvimento do frontend e na sua integração com uma API REST existente, disponibilizada pelo professor.

## Integrantes

| Nome completo | GitHub |
| --- | --- |
| Caio Bueno Finocchio Martins | [CaioBFM](https://github.com/CaioBFM) |
| Diego Alves de Oliveira | [diego-codev](https://github.com/diego-codev) |
| Gustavo Alessandro de Souza Sabino | [GUSTAVO-ALESSANDRO](https://github.com/GUSTAVO-ALESSANDRO) |

## Tecnologias utilizadas

**Frontend:** JavaScript, React, Next.js, Bootstrap, Font Awesome, Axios, Chart.js e react-chartjs-2. ESLint para análise de código.

**Backend:** Python, Django 6.0.3, Django REST Framework, django-cors-headers, django-filter e SQLite.

## Pré-requisitos

Instale os seguintes programas antes de começar:

- [Git](https://git-scm.com/downloads).
- [Python](https://www.python.org/downloads/), versão 3.12, 3.13 ou 3.14. São as versões compatíveis com o Django 6.0, conforme a [documentação oficial](https://docs.djangoproject.com/en/6.0/faq/install/#what-python-version-can-i-use-with-django).
- [Node.js 24 LTS](https://nodejs.org/en/download), versão utilizada no desenvolvimento.
- npm, incluído na instalação do Node.js.

O SQLite armazena os dados em um arquivo local e dispensa a instalação de um servidor de banco de dados separado.

## Instalação e execução

### Instalação inicial

Clone o repositório do grupo e entre na pasta do projeto:

```bash
git clone https://github.com/GUSTAVO-ALESSANDRO/gestao-tcc.git
cd gestao-tcc
```

#### Backend — primeiro terminal

Entre na pasta do backend e crie o ambiente virtual:

```bash
cd backend
python -m venv venv
```

No Linux/macOS, utilize `python3` no comando de criação caso `python` não esteja disponível. No Windows, pode ser necessário utilizar `py`.

Ative o ambiente virtual de acordo com seu terminal:

Linux/macOS:

```bash
source venv/bin/activate
```

Windows (PowerShell):

```powershell
.\venv\Scripts\Activate.ps1
```

Windows (Prompt de Comando):

```bat
venv\Scripts\activate.bat
```

Com o ambiente virtual ativo, instale as dependências:

```bash
python -m pip install -r requirements.txt
```

Crie uma chave aleatória para este ambiente local. Execute o comando uma única vez, dentro de `backend`:

```bash
python -c "import secrets; from pathlib import Path; Path('.secret_key').open('x').write(secrets.token_urlsafe(64))"
```

O arquivo `.secret_key` é ignorado pelo Git. Guarde a chave em segurança e não a compartilhe. O comando não sobrescreve um arquivo existente.

Configure as variáveis no terminal do backend. No Linux/macOS:

```bash
export DJANGO_SECRET_KEY="$(cat .secret_key)"
export DJANGO_DEBUG=true
```

No Windows (PowerShell):

```powershell
$env:DJANGO_SECRET_KEY = Get-Content -Raw .secret_key
$env:DJANGO_DEBUG = "true"
```

No Windows (Prompt de Comando):

```bat
set /p DJANGO_SECRET_KEY=<.secret_key
set DJANGO_DEBUG=true
```

As variáveis valem para o terminal atual; configure-as novamente ao abrir outro terminal para o backend. `DJANGO_DEBUG` é desativado por padrão. A configuração explícita para desenvolvimento permite ao Django servir os arquivos do Admin e os PDFs locais. Em produção, mantenha o modo de depuração desativado e configure um servidor apropriado para arquivos estáticos e de mídia.

Por padrão, o backend aceita os hosts locais e permite acesso do frontend em `localhost:3000` e `127.0.0.1:3000`. Para outros ambientes, configure `DJANGO_ALLOWED_HOSTS` e `DJANGO_CORS_ALLOWED_ORIGINS` como listas separadas por vírgulas, com os hosts e as origens necessários.

Aplique as migrações existentes e carregue os dados iniciais:

```bash
python manage.py migrate
python load.py
```

**Execute `load.py` somente na configuração inicial**, ou quando quiser reiniciar os dados de demonstração. O script apaga os registros existentes de TCCs, alunos, professores, cursos, departamentos e unidades acadêmicas antes de criar novos dados. Não o execute para iniciar o sistema no dia a dia.

Inicie o servidor:

```bash
python manage.py runserver
```

API disponível em [http://127.0.0.1:8000/api/](http://127.0.0.1:8000/api/).

#### Frontend — segundo terminal

Mantenha o primeiro terminal aberto. Em um segundo terminal, entre na pasta do projeto clonado e depois no frontend:

```bash
cd gestao-tcc/frontend
npm ci
```

Se o segundo terminal já estiver na raiz `gestao-tcc`, utilize apenas `cd frontend`.

Crie o arquivo de configuração local a partir do exemplo:

Linux/macOS:

```bash
cp .env.example .env.local
```

Windows (PowerShell ou Prompt de Comando):

```powershell
copy .env.example .env.local
```

Confira se `.env.local` contém a URL do backend:

```dotenv
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Inicie o frontend:

```bash
npm run dev
```

Acesse o sistema em [http://localhost:3000](http://localhost:3000).

**Os dois servidores precisam permanecer em execução simultaneamente.** Para encerrar cada um, pressione `Ctrl+C` no respectivo terminal. Se alterar `.env.local`, reinicie o frontend.

### Execuções posteriores

Não é necessário reinstalar as dependências nem carregar novamente os dados iniciais. Partindo da raiz do projeto, abra dois terminais.

No primeiro, entre no backend:

```bash
cd backend
```

Ative o ambiente virtual e configure `DJANGO_SECRET_KEY` e `DJANGO_DEBUG` com os comandos correspondentes ao seu terminal, apresentados na instalação inicial. Em seguida, execute:

```bash
python manage.py runserver
```

No segundo, inicie o frontend:

```bash
cd frontend
npm run dev
```

### Validação

Na pasta `frontend`, execute:

```bash
npm run lint
npm run build
```

O primeiro comando analisa o código com ESLint; o segundo gera a versão de produção do frontend.

## Funcionalidades

| Módulo | Funcionalidades implementadas no frontend |
| --- | --- |
| Alunos | Listagem, busca por nome ou matrícula e detalhes com identificação do curso. |
| Professores | Listagem, busca por nome e detalhes com identificação do departamento. |
| Dashboard | Total de TCCs, gráficos por status e orientador e atualização dos dados. |
| Interface geral | Página inicial com atalhos, navegação responsiva e alternância entre tema claro e escuro com persistência local. |

As consultas de alunos e professores incluem quantidade de resultados e estados de carregamento, erro, lista vazia e registro inexistente.

As páginas próprias de TCCs, cursos, departamentos e unidades acadêmicas ainda apresentam apenas seus títulos. Cadastro de TCCs, upload de PDF e alteração de status não estão implementados no frontend. Cursos e departamentos já são consultados como informações relacionadas nas telas de alunos e professores.

## Estrutura e arquitetura

```text
gestao-tcc/
├── frontend/
│   ├── src/
│   │   ├── app/           # Páginas e rotas
│   │   ├── components/    # Componentes de interface reutilizáveis
│   │   ├── services/      # Consultas à API por funcionalidade
│   │   └── lib/           # Cliente Axios compartilhado
│   ├── public/            # Arquivos estáticos
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── core/              # Modelos, serializers, views e migrações
│   ├── tcc_project/       # Configuração do Django
│   ├── manage.py
│   ├── load.py
│   └── requirements.txt
├── docs/                  # Documentação complementar
├── LICENSE
└── README.md
```

O frontend e o backend são aplicações separadas. O Next.js organiza as páginas em `app`, os elementos reutilizáveis em `components` e as consultas em `services`. Os serviços utilizam o cliente Axios de `lib/apiClient.js` para enviar requisições HTTP à API REST e receber dados em JSON.

O Django fornece os endpoints e acessa o banco SQLite. A URL usada pelo frontend é definida em `.env.local`.

## Créditos e referências

O backend foi disponibilizado pelo professor como material acadêmico e **não foi desenvolvido pelos integrantes do grupo**. Ele foi incorporado a este repositório para facilitar a instalação e execução do sistema completo. Seu README e sua licença originais estão preservados em `backend/`. Foram feitas pequenas adaptações de segurança nas configurações: chave e modo de depuração por variáveis de ambiente, além de restrições de hosts e origens CORS.

Referências oficiais da disciplina:

- [Backend original — projeto-gestao-tccs](https://github.com/ufla-prog-web/projeto-gestao-tccs).
- [Material sobre Django REST Framework — aula-djangorest-01](https://github.com/ufla-prog-web/aula-djangorest-01).
