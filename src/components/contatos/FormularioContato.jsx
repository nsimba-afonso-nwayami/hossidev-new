"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import contactoSchema from "@/validations/contactoSchema";

const WHATSAPP_NUMBER = "244924034804";

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export default function FormularioContato() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(contactoSchema),
    mode: "onTouched",
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      assunto: "",
      mensagem: "",
    },
  });

  const onSubmit = async (data) => {
    let whatsappWindow;

    try {
      const mensagem = `
        *NOVA MENSAGEM — SITE HOSSIDEV*

        *Nome:* ${data.nome}
        *E-mail:* ${data.email}
        *Telefone:* ${data.telefone}

        *Assunto:* ${data.assunto}

        *Mensagem:*
        ${data.mensagem}
              `.trim();

      const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

      // Abre uma janela e bloqueia o acesso à janela de origem.
      whatsappWindow = window.open("about:blank", "_blank");

      if (!whatsappWindow) {
        toast.error(
          "Não foi possível abrir o WhatsApp. Verifique se o navegador bloqueou a janela."
        );
        return;
      }

      whatsappWindow.opener = null;
      whatsappWindow.document.referrerPolicy = "no-referrer";

      // Pequeno atraso para permitir visualizar o processamento.
      await delay(800);

      whatsappWindow.location.replace(whatsappURL);

      toast.success(
        "Mensagem preparada! Conclua o envio pelo WhatsApp."
      );
    } catch {
      whatsappWindow?.close();

      toast.error(
        "Ocorreu um erro ao preparar a mensagem. Tente novamente."
      );
    }
  };

  const onInvalid = () => {
    toast.error("Verifique os campos e corrija os erros do formulário.");
  };

  return (
    <section className="bg-hossidev-light py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-hossidev-dark">Envie-nos uma </span>
            <span className="text-hossidev-primary">mensagem</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/70 sm:text-base">
            Preencha o formulário abaixo com os seus dados e a sua mensagem.
            A nossa equipa entrará em contacto consigo assim que possível.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          noValidate
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          <Input
            label="Nome completo"
            name="nome"
            type="text"
            placeholder="Introduza o seu nome"
            registration={register("nome")}
            error={errors.nome?.message}
          />

          <Input
            label="E-mail"
            name="email"
            type="email"
            placeholder="exemplo@email.com"
            registration={register("email")}
            error={errors.email?.message}
          />

          <Input
            label="Telefone"
            name="telefone"
            type="tel"
            placeholder="+244 900 000 000"
            registration={register("telefone")}
            error={errors.telefone?.message}
          />

          <Input
            label="Assunto"
            name="assunto"
            type="text"
            placeholder="Assunto da mensagem"
            registration={register("assunto")}
            error={errors.assunto?.message}
          />

          <Textarea
            label="Mensagem"
            name="mensagem"
            placeholder="Escreva a sua mensagem..."
            rows={6}
            className="sm:col-span-2"
            registration={register("mensagem")}
            error={errors.mensagem?.message}
          />

          <div className="sm:col-span-2">
            <Button
              type="submit"
              fullWidth
              isLoading={isSubmitting}
              disabled={isSubmitting}
            >
              Enviar mensagem
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
