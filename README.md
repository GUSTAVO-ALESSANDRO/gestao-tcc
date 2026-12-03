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

### Configuração do ambiente

As configurações dos dois aplicativos ficam no arquivo `.env` da raiz do repositório. Se ele ainda não existir, crie-o a partir do exemplo:

Linux/macOS:

```bash
cp .env.example .env
```

Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

Defina em `DJANGO_SECRET_KEY` uma chave aleatória e exclusiva para o ambiente local. Não compartilhe nem versione o arquivo `.env`; ele já é ignorado pelo Git. O backend lê esse arquivo ao iniciar, e o Next.js usa `NEXT_PUBLIC_API_URL` para localizar a API.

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

`DJANGO_DEBUG`, `DJANGO_ALLOWED_HOSTS` e `DJANGO_CORS_ALLOWED_ORIGINS` também são lidos do `.env` na raiz. Os valores do exemplo habilitam o desenvolvimento local. Em produção, mantenha o modo de depuração desativado e configure hosts e origens adequados.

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

Confira se `.env` na raiz contém a URL do backend:

```dotenv
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Inicie o frontend. O Next.js carrega a configuração do `.env` na raiz automaticamente:

```bash
npm run dev
```

Acesse o sistema em [http://localhost:3000](http://localhost:3000).

**Os dois servidores precisam permanecer em execução simultaneamente.** Para encerrar cada um, pressione `Ctrl+C` no respectivo terminal. Se alterar `.env`, reinicie os dois servidores.

### Execuções posteriores

Não é necessário reinstalar as dependências nem carregar novamente os dados iniciais. Partindo da raiz do projeto, abra dois terminais.

No primeiro, entre no backend e ative o ambiente virtual:

```bash
cd backend
.\venv\Scripts\Activate.ps1
```

O caminho de ativação acima é para PowerShell no Windows; use o comando de ativação apropriado ao seu terminal, conforme a instalação inicial. Não é necessário exportar variáveis manualmente: o Django lê o `.env` na raiz. Execute:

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
| Cursos | Listagem, busca por nome, sigla ou código e detalhes. |
| Departamentos | Listagem, busca por nome ou sigla, filtro por unidade acadêmica e detalhes. |
| Unidades acadêmicas | Listagem, busca por nome ou sigla e detalhes. |
| TCCs | Listagem e busca por título, aluno, orientador ou curso; cadastro e edição; alteração de status; upload, visualização e download de PDF. |
| Dashboard | Total de TCCs, indicadores por status e gráficos por status, orientador, curso e tipo. |
| Interface geral | Página inicial com atalhos, navegação responsiva e alternância entre tema claro e escuro com persistência local. |

As telas de consulta incluem busca, paginação, ordenação e estados de carregamento, erro e lista vazia. As telas de detalhes tratam registros inexistentes.

Cursos e departamentos também são consultados como informações relacionadas nas telas de alunos e professores. O formulário de TCC valida o arquivo selecionado como PDF antes de enviá-lo como `multipart/form-data`.

## Estrutura e arquitetura

```text
gestao-tcc/
├── .env.example         # Configuração de exemplo para os dois aplicativos
├── .gitignore
├── frontend/
│   ├── src/
│   │   ├── app/           # Páginas e rotas
│   │   ├── components/    # Componentes de interface reutilizáveis
│   │   ├── services/      # Consultas à API por funcionalidade
│   │   └── lib/           # Cliente Axios compartilhado
│   ├── public/            # Arquivos estáticos
│   └── package.json
├── backend/
│   ├── core/              # Modelos, serializers, views e migrações
│   ├── tcc_project/       # Configuração do Django
│   ├── manage.py
│   ├── load.py
│   └── requirements.txt
├── LICENSE
└── README.md
```

O frontend e o backend são aplicações separadas. O Next.js organiza as páginas em `app`, os elementos reutilizáveis em `components` e as consultas em `services`. Os serviços utilizam o cliente Axios de `lib/apiClient.js` para enviar requisições HTTP à API REST e receber dados em JSON.

O Django fornece os endpoints e acessa o banco SQLite. Ambos os aplicativos carregam suas configurações do `.env` na raiz.

## Créditos e referências

O backend foi disponibilizado pelo professor como material acadêmico e **não foi desenvolvido pelos integrantes do grupo**. Ele foi incorporado a este repositório para facilitar a instalação e execução do sistema completo. Seu README e sua licença originais estão preservados em `backend/`. Foram feitas pequenas adaptações de segurança nas configurações: chave e modo de depuração por variáveis de ambiente, além de restrições de hosts e origens CORS.

Referências oficiais da disciplina:

- [Backend original — projeto-gestao-tccs](https://github.com/ufla-prog-web/projeto-gestao-tccs).
- [Material sobre Django REST Framework — aula-djangorest-01](https://github.com/ufla-prog-web/aula-djangorest-01).
