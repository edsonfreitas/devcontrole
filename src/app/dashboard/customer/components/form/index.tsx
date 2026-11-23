"use client";

import { useForm } from "react-hook-form";
import { email, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/input";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

//Schema de validação zod
const schema = z.object({
  name: z.string().min(1, "O campo nome é obrigatório"),
  email: z
    .string({ error: "O e-mail é obrigatório" })
    .trim()
    .pipe(
      z.email({
        error: (issue) =>
          issue.input === ""
            ? "O e-mail é obrigatório"
            : "Formato de e-mail inválido",
      }),
    ),
  phone: z
    .string({ error: "O telefone é obrigatório" })
    .trim()
    .min(1, { error: "O telefone é obrigatório" })
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, "");
        return digits.length === 10 || digits.length === 11;
      },
      {
        error: "Telefone inválido. Informe DDD + número",
      },
    ),
  address: z.string(),
});
//-->Schema de validação zod<--//

//Types
type FormData = z.infer<typeof schema>;

export function NewCustomerForm({ userId }: { userId: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  //navegando no client
  const router = useRouter();

  //Created Customer
  async function handleRegisterCustomer(data: FormData) {
    await api.post("/api/customer", {
      name: data.name,
      phone: data.phone,
      email: data.email,
      address: data.address,
      userId: userId,
    });
    router.refresh();
    router.replace("/dashboard/customer");
  }
  return (
    <form
      className="flex flex-col mt-6"
      onSubmit={handleSubmit(handleRegisterCustomer)}
    >
      {/*Input nome*/}
      <label className="mb-1 text-lg font-medium">Nome Completo</label>
      <Input
        type="text"
        name="name"
        placeholder="Digite seu nome completo"
        error={errors.name?.message}
        register={register}
      />
      {/*Input phone and email*/}
      <section className="flex gap-2 my-2 flex-col sm:flex-row">
        <div className="flex-1">
          <label className="mb-1 text-lg font-medium">Telefone</label>
          <Input
            type="text"
            name="phone"
            placeholder="(DD)-xxxxx-xxxx"
            error={errors.phone?.message}
            register={register}
          />
        </div>
        <div className="flex-1">
          <label className="mb-1 text-lg font-medium">Email</label>
          <Input
            type="email"
            name="email"
            placeholder="Digite o e-mail"
            error={errors.email?.message}
            register={register}
          />
        </div>
      </section>
      {/*Input Address*/}
      <label className="mb-1 text-lg font-medium">Endereço Completo</label>
      <Input
        type="text"
        name="address"
        placeholder="Digite o endereço do cliente"
        error={errors.address?.message}
        register={register}
      />
      <button
        type="submit"
        className="bg-blue-500 my-4 px-2 h-11 rounded text-white font-bold"
      >
        Cadastrar
      </button>
    </form>
  );
}
