'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { generateEasierMicroGoal } from '@/app/actions';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Loader2 } from 'lucide-react';

type NewMicroGoalModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSetNewMicroGoal: (newGoal: string) => void;
  todaysMood?: string;
  goalTarget: string;
  originalMicroGoal: string;
};

const formSchema = z.object({
  microGoal: z.string().min(5, {
    message: 'Sua micro meta precisa ter pelo menos 5 caracteres.',
  }).max(100, { message: 'Sua micro meta não pode ter mais de 100 caracteres.' }),
});

export default function NewMicroGoalModal({
  isOpen,
  onClose,
  onSetNewMicroGoal,
  todaysMood,
  goalTarget,
  originalMicroGoal,
}: NewMicroGoalModalProps) {
  const [isSuggesting, setIsSuggesting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      microGoal: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    onSetNewMicroGoal(values.microGoal);
    form.reset();
    onClose();
  };

  const handleSuggestGoal = async () => {
    if (!todaysMood) return;
    setIsSuggesting(true);
    try {
      const response = await generateEasierMicroGoal({
        mood: todaysMood,
        goalTarget: goalTarget,
        originalMicroGoal: originalMicroGoal,
      });
      if (response.suggestedMicroGoal) {
        form.setValue('microGoal', response.suggestedMicroGoal);
      }
    } catch (error) {
      console.error('Failed to suggest a goal', error);
    } finally {
      setIsSuggesting(false);
    }
  };

  const showSuggestionButton = todaysMood === 'terrible' || todaysMood === 'bad';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Próxima Micro Meta</DialogTitle>
          <DialogDescription>
            Parabéns por concluir a etapa anterior! Qual é o próximo passo ridiculamente fácil?
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="microGoal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nova Micro Meta</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Ler uma página de um livro..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {showSuggestionButton && (
              <Button
                type="button"
                variant="outline"
                className="w-full border-accent text-accent hover:bg-accent/10 hover:text-accent"
                onClick={handleSuggestGoal}
                disabled={isSuggesting}
              >
                {isSuggesting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Sugerir meta mais leve
              </Button>
            )}
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="ghost">Cancelar</Button>
              </DialogClose>
              <Button type="submit">
                Salvar e Continuar <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
