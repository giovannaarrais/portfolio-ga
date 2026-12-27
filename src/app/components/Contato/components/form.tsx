"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const formSchema = z.object({
    nome: z.string().max(200),
    email: z.email("Email inválido"),
    mensagem: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

const FormContato = () => {
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            nome: "",
            email: "",
            mensagem: "",
        },
    });

    const isSubmitting = form.formState.isSubmitting;

    async function onSubmit(values: FormValues) {
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });

            if (!response.ok) {
                toast.error("Erro ao enviar email");
                return;
            }

            console.log("response", response);
            console.log("values", values);
            toast.success("Email enviado com sucesso!");
            form.reset();
        } catch (error) {
            console.log(error);
            toast.error("Falha ao enviar email");
        }
    }

    return (
        <div className="mt-6">
            <Form {...form}>
                <form
                    id="contato-form"
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-3.5"
                >
                    <FormField
                        control={form.control}
                        name="nome"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        id="contato-nome"
                                        placeholder="Digite seu nome"
                                        required
                                        className="contact-input h-12 rounded-full px-5 text-sm shadow-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        type="email"
                                        placeholder="Digite seu email"
                                        required
                                        className="contact-input h-12 rounded-full px-5 text-sm shadow-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="mensagem"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Textarea
                                        className="contact-input max-h-[220px] min-h-[135px] resize-y rounded-2xl px-5 py-4 text-sm shadow-none"
                                        placeholder="Digite sua mensagem"
                                        required
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="contact-submit mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold"
                    >
                        {isSubmitting ? "Enviando..." : "Enviar mensagem"}
                        {!isSubmitting && <Send size={15} />}
                    </Button>
                </form>
            </Form>
        </div>
    );
};

export default FormContato;
