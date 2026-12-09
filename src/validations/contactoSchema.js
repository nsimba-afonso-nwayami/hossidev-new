import * as yup from "yup";

const contactoSchema = yup.object({
  nome: yup
    .string()
    .trim()
    .required("O nome completo é obrigatório.")
    .min(3, "Introduza pelo menos 3 caracteres."),

  email: yup
    .string()
    .trim()
    .required("O e-mail é obrigatório.")
    .email("Introduza um endereço de e-mail válido."),

  telefone: yup
    .string()
    .trim()
    .required("O telefone é obrigatório.")
    .matches(
      /^[+]?[0-9\s()-]{9,20}$/,
      "Introduza um número de telefone válido."
    ),

  assunto: yup
    .string()
    .trim()
    .required("O assunto é obrigatório.")
    .min(3, "O assunto deve ter pelo menos 3 caracteres."),

  mensagem: yup
    .string()
    .trim()
    .required("A mensagem é obrigatória.")
    .min(10, "A mensagem deve ter pelo menos 10 caracteres."),
});

export default contactoSchema;
