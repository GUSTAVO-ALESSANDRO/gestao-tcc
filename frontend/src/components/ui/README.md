# Componentes reutilizáveis de interface

Os componentes desta pasta compartilham estilos, cores e suporte aos temas claro e escuro do sistema. Importe-os pelo caminho `@/components/ui/NomeDoComponente`.

## Cabeçalhos e detalhes

### `PageHeader`

Apresenta o título de uma página e textos opcionais.

| Propriedade | Tipo | Uso |
| --- | --- | --- |
| `title` | `string` | Título principal. |
| `description` | `string` | Descrição abaixo do título (opcional). |
| `eyebrow` | `string` | Identificação curta acima do título (opcional). |

```jsx
<PageHeader title="Cursos" description="Consulte os cursos cadastrados." />
```

### `Breadcrumb`

Recebe `items`, um array de `{ label, href? }`. Itens com `href` são links; o último item sem `href` representa a página atual.

```jsx
<Breadcrumb items={[{ label: "Cursos", href: "/cursos" }, { label: "Detalhes" }]} />
```

### `DetailCard`

Recebe `title` e `fields`, um array de `{ label, value, secondary? }`. `value` pode ser texto ou conteúdo React; `secondary` aplica estilo secundário.

```jsx
<DetailCard title="Informações" fields={[
  { label: "Nome", value: curso.nome },
  { label: "ID", value: curso.id, secondary: true },
]} />
```

## Busca, filtros e tabelas

### `SearchBar`

Propriedades: `value`, `onChange`, `onSubmit`, `label` e `placeholder`. `onChange` recebe o texto; `onSubmit` recebe o evento do formulário.

```jsx
<SearchBar value={busca} onChange={setBusca} onSubmit={pesquisar}
  label="Buscar cursos" placeholder="Nome, sigla ou código" />
```

### `FilterSelect`

Propriedades: `label`, `value`, `onChange` e `options`. Cada opção deve ter `id` e `nome`. A opção vazia é apresentada como “Todos”. `onChange` recebe o valor selecionado como texto.

```jsx
<FilterSelect label="Filtrar por curso" value={cursoId}
  onChange={setCursoId} options={cursos} />
```

### `DataTable`

Propriedades: `columns`, `rows`, `caption`, `getRowKey`, `sorting` e `onSort`. Cada coluna tem `key` e `label`; pode incluir `render(row)`, `sortable: true` e `sortValue(row)` para definir o valor ordenado. `sorting` tem formato `{ key, direction }`, com direção `asc` ou `desc`. `onSort` recebe a chave da coluna.

```jsx
const columns = [
  { key: "nome", label: "Nome", sortable: true },
  { key: "acoes", label: "Ações", render: (curso) => <Link href={`/cursos/${curso.id}`}>Detalhes</Link> },
];

<DataTable columns={columns} rows={cursos} caption="Cursos cadastrados"
  getRowKey={(curso) => curso.id} sorting={ordenacao} onSort={ordenar} />
```

`sortRows(rows, columns, sorting)`, exportada por `DataTable.jsx`, ordena os registros em português e considera `sortValue` quando informado.

### `Pagination`

Propriedades: `total`, `page`, `pageSize`, `onPageChange`, `onPageSizeChange` e `itemLabel`. `pageSize` aceita `10`, `25`, `50` ou `"all"`; os callbacks recebem, respectivamente, o novo número de página e o tamanho selecionado.

```jsx
<Pagination total={registros.length} page={pagina} pageSize={porPagina}
  onPageChange={setPagina} onPageSizeChange={setPorPagina} itemLabel="cursos" />
```

## Estados, status e exportação

- `LoadingState({ message? })`: indicador de carregamento; mensagem padrão “Carregando dados...”.
- `EmptyState({ message? })`: mensagem para listas vazias; possui texto padrão.
- `ErrorState({ message })`: mensagem de erro acessível.
- `StatusBadge({ status, label? })`: marcador semântico para status `0` (Em Elaboração), `1` (Enviado), `2` (Aprovado) e `3` (Reprovado). `label` substitui o texto padrão.
- `ExportButton({ onClick, disabled? })`: botão de exportação CSV com ícone de download. A montagem e geração do CSV ficam a cargo da função de exportação da funcionalidade consumidora.

```jsx
<LoadingState message="Carregando cursos..." />
<StatusBadge status={tcc.status} label={tcc.status_display} />
<ExportButton onClick={exportarCsv} disabled={cursos.length === 0} />
```

Os estilos compartilhados estão em `ui.module.css`; os componentes podem ser combinados com componentes locais do módulo sem copiar esses estilos.
