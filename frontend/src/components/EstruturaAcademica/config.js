import { listarCursos, consultarCurso } from "@/services/cursoService";
import { listarDepartamentos, consultarDepartamento } from "@/services/departamentoService";
import { listarUnidadesAcademicas, consultarUnidadeAcademica } from "@/services/unidadeAcademicaService";

const sigla = { key: "sigla", label: "Sigla" };

export const cursos = {
    titulo: "Cursos", singular: "Curso", rota: "/cursos",
    busca: "Nome, sigla ou código", campos: [sigla, { key: "codigo", label: "Código" }],
    naoEncontrado: "Curso não encontrado.",
    listar: listarCursos, consultar: consultarCurso,
};

export const departamentos = {
    titulo: "Departamentos", singular: "Departamento", rota: "/departamentos",
    busca: "Nome ou sigla", campos: [sigla],
    naoEncontrado: "Departamento não encontrado.",
    relacao: "unidade_academica", rotuloRelacao: "Unidade acadêmica",
    listar: listarDepartamentos, consultar: consultarDepartamento, listarRelacionados: listarUnidadesAcademicas,
};

export const unidadesAcademicas = {
    titulo: "Unidades Acadêmicas", singular: "Unidade Acadêmica", rota: "/unidades-academicas",
    busca: "Nome ou sigla", campos: [sigla],
    naoEncontrado: "Unidade acadêmica não encontrada.",
    listar: listarUnidadesAcademicas, consultar: consultarUnidadeAcademica,
};
