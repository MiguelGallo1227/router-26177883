# router-26177883 — Academia — Miguel

**Aluno:** Miguel Andrade Gallo
**RA:** 26177883

SPA em React com React Router (Vite). Módulo de cadastro de uma academia.

## Meus parâmetros

Dígitos do RA: 2 6 1 7 7 8 8 3

| Parâmetro | Cálculo | Resultado |
|-----------|---------|-----------|
| A | dois últimos dígitos = 83; 83 ÷ 20 = 4, resto 3 | Academia, slug `alunos` |
| B | antepenúltimo dígito = 8 | Nome com no máximo 30 caracteres e contador visível |
| C | 2+6+1+7+7+8+8+3 = 42; 42 ÷ 6 = 7, resto 0 | Lista `<ul>`, um registro por linha |
| D | quarto dígito do final = 7; 7 ÷ 4 = 1, resto 3 | Navbar no topo: nome à esquerda, links à direita, quantidade ao lado da visualização |
| Cor | três últimos dígitos = 883; 883 ÷ 360 = 2, resto 163 | `hsl(163, 60%, 35%)` (verde-azulado, aprox. `#248F71`) |

A cor calculada pelo RA fica na variável `--cor-principal` (marca, indicador de matrícula ativa e linha do rodapé). O vermelho (`--cor-destaque`) é só estilo visual.

Campos do cadastro (Tabela A, linha 3): Nome, Peso (kg), Plano (Mensal, Trimestral, Anual) e Telefone.

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

## Rotas

| Rota | Página |
|------|--------|
| `/` | Home |
| `/alunos/novo` | Cadastro |
| `/alunos` | Visualização |
| `/alunos/:id` | Detalhes do aluno (O2) |
| `/alunos/:id/editar` | Edição do aluno (O4) |
| `*` | Página não encontrada |

## Opcionais feitos

- O2 — Página de detalhes (`/alunos/:id`, com `useParams` e `find`)
- O3 — Remover (função `removerRegistro` no App, com `filter`)
- O4 — Editar (`/alunos/:id/editar`, reaproveitando o formulário, com `map`)
- O5 — Busca pelo nome enquanto digita
- O6 — Persistência no `localStorage` com `useEffect`
