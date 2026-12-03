import { listarAlunos, buscarAlunos, consultarAluno, listarCursos } from "@/services/alunoService";
import { listarProfessores, buscarProfessores, consultarProfessor, listarDepartamentos } from "@/services/professorService";

export const alunos = {
    titulo: "Alunos", singular: "Aluno", rota: "/alunos",
    busca: "Nome ou matrícula", relacao: "curso", rotuloRelacao: "Curso",
    listar: listarAlunos, buscar: buscarAlunos, consultar: consultarAluno, listarRelacionados: listarCursos,
};

export const professores = {
    titulo: "Professores", singular: "Professor", rota: "/professores",
    busca: "Nome", relacao: "departamento", rotuloRelacao: "Departamento",
    listar: listarProfessores, buscar: buscarProfessores, consultar: consultarProfessor, listarRelacionados: listarDepartamentos,
};

export function nomeRelacionado(registro, relacionados, config) {
    const id = registro[config.relacao];
    return relacionados.find((item) => item.id === id)?.nome ?? `Não encontrado (ID: ${id})`;
}
