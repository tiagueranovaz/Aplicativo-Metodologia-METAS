

'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Goal, GoalTemplate } from '@/lib/constants';
import { FREE_GOAL_LIMIT, FREQUENCY_OPTIONS, GOAL_TYPES, GOAL_TEMPLATES, CATEGORIES } from '@/lib/constants';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Loader2, Target, Star, Lightbulb } from 'lucide-react';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  target: z.string().min(10, {
    message: 'Seu alvo precisa ter pelo menos 10 caracteres.',
  }).max(200, { message: 'Seu alvo não pode ter mais de 200 caracteres.' }),
  
  currentMicroGoal: z.string().min(5, 'Sua micro meta precisa ter pelo menos 5 caracteres.'),

  frequency: z.string({ required_error: "Por favor, selecione uma frequência."}).min(1, {
    message: 'Por favor, selecione uma frequência.',
  }),
  category: z.string({ required_error: "Por favor, selecione uma categoria."}).min(1, {
    message: 'Por favor, selecione uma categoria.',
  }),
  goalType: z.enum(['continuous', 'time', 'target'], {
    required_error: 'Você precisa selecionar um tipo de meta.'
  }),
  durationDays: z.coerce.number().optional(),
  targetValue: z.coerce.number().optional(),
  targetUnit: z.string().optional(),
  incrementValue: z.coerce.number().optional(),
}).superRefine((data, ctx) => {
    if (data.goalType === 'time') {
        if (!data.durationDays || data.durationDays <= 0) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'A duração é obrigatória e deve ser maior que zero.',
                path: ['durationDays']
            });
        }
    }
    if (data.goalType === 'target') {
        if (!data.targetValue || data.targetValue <= 0) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'O valor do alvo é obrigatório e deve ser maior que zero.',
                path: ['targetValue']
            });
        }
        if (!data.targetUnit || data.targetUnit.trim() === '') {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'A unidade é obrigatória (ex: páginas, km, minutos).',
                path: ['targetUnit']
            });
        }
        if (!data.incrementValue || data.incrementValue <= 0) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'O incremento é obrigatório e deve ser maior que zero.',
                path: ['incrementValue']
            });
        }
    }
});


type GoalSetupProps = {
  onGoalSet: (goal: Omit<Goal, 'id' | 'completed' | 'currentProgress'>) => Promise<void>;
  onCancel: () => void;
  editingGoal?: Goal | null;
  isSaving?: boolean;
  isPremium: boolean;
  goalCount: number;
};

export default function GoalSetup({ onGoalSet, onCancel, editingGoal, isSaving, isPremium, goalCount }: GoalSetupProps) {
  const isEditing = !!editingGoal;
  const router = useRouter();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      target: editingGoal?.target || '',
      currentMicroGoal: editingGoal?.currentMicroGoal || '',
      frequency: editingGoal?.frequency || 'daily',
      category: editingGoal?.category || '',
      goalType: editingGoal?.goalType || 'continuous',
      durationDays: editingGoal?.durationDays || undefined,
      targetValue: editingGoal?.targetValue || undefined,
      targetUnit: editingGoal?.targetUnit || '',
      incrementValue: editingGoal?.incrementValue || undefined,
    },
    mode: 'onChange',
  });
  
  const watchedGoalType = form.watch('goalType');
  const showUpgradeMessage = !isEditing && !isPremium && goalCount >= FREE_GOAL_LIMIT;

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (showUpgradeMessage) {
        router.push('/pro');
        return;
    }
    
    const finalValues: Omit<Goal, 'id' | 'completed' | 'currentProgress'> = {
      ...values,
      createdAt: new Date().toISOString(),
      microGoalType: 'single', 
      microGoal: values.currentMicroGoal,
    };

    onGoalSet(finalValues);
  }
  
  const handleSelectTemplate = (template: GoalTemplate) => {
    form.setValue('target', template.titulo);
    form.setValue('currentMicroGoal', template.microMeta);
    form.setValue('category', template.categoria);
    form.setValue('goalType', 'continuous');
  };

  const templatesByCategory = GOAL_TEMPLATES.reduce((acc, template) => {
    const category = template.categoria;
    if (!acc[category]) {
        acc[category] = [];
    }
    acc[category].push(template);
    return acc;
  }, {} as Record<string, GoalTemplate[]>);


  return (
    <Card className="w-full max-w-2xl shadow-lg animate-in fade-in-50 duration-500">
      {showUpgradeMessage ? (
        <>
            <CardHeader className="text-center">
                 <div className="mx-auto bg-accent/20 text-accent rounded-full p-3 w-fit mb-4">
                    <Star className="h-8 w-8" />
                </div>
                <CardTitle className="text-3xl font-headline">Limite de Metas Atingido</CardTitle>
                <CardDescription className="text-base">
                    O plano gratuito permite {FREE_GOAL_LIMIT} meta. Para adicionar mais, você precisa do M.E.T.A.S Premium.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground">
                    O plano Premium oferece metas ilimitadas, remove todos os anúncios e desbloqueia ferramentas exclusivas para acelerar sua jornada.
                </p>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-2">
                <Button type="button" variant="ghost" onClick={onCancel} className="w-full sm:w-auto">
                    Cancelar
                </Button>
                <Button onClick={() => router.push('/pro')} className="w-full text-lg py-6 sm:py-2 sm:h-10">
                    <Star className="mr-2 h-4 w-4" /> Conheça o M.E.T.A.S Premium
                </Button>
            </CardFooter>
        </>
      ) : (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary text-primary-foreground rounded-full p-3 w-fit mb-4">
                <Target className="h-8 w-8" />
                </div>
                <CardTitle className="text-3xl font-headline">{isEditing ? 'Editar Sua Meta' : 'Defina Sua Meta'}</CardTitle>
                <CardDescription className="text-base">
                {isEditing ? 'Ajuste os detalhes do seu grande alvo e sua micro meta.' : 'Descreva seu grande alvo e a primeira micro meta para começar.'}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>
                      <div className="flex items-center gap-2 text-primary font-semibold">
                        <Lightbulb className="h-5 w-5"/>
                        <span>Sem ideias? Comece com um modelo</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <Accordion type="single" collapsible className="w-full pl-4">
                         {CATEGORIES.map(category => (
                            templatesByCategory[category] && (
                              <AccordionItem value={category} key={category}>
                                <AccordionTrigger>{category}</AccordionTrigger>
                                <AccordionContent className="space-y-2">
                                  {templatesByCategory[category].map(template => (
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      className="w-full justify-start h-auto text-left"
                                      key={template.titulo}
                                      onClick={() => handleSelectTemplate(template)}
                                    >
                                      <div>
                                        <p className="font-semibold">{template.titulo}</p>
                                        <p className="font-normal text-muted-foreground">Passo: {template.microMeta}</p>
                                      </div>
                                    </Button>
                                  ))}
                                </AccordionContent>
                              </AccordionItem>
                            )
                         ))}
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <div className="space-y-4">
                    <FormLabel className="text-lg font-semibold">1. Qual é o tipo da sua meta?</FormLabel>
                    <FormField
                        control={form.control}
                        name="goalType"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                            <FormControl>
                                <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="grid grid-cols-1 md:grid-cols-3 gap-4"
                                disabled={isEditing}
                                >
                                {GOAL_TYPES.map(type => (
                                    <FormItem key={type.value} className="flex-1">
                                        <FormControl>
                                            <RadioGroupItem value={type.value} id={type.value} className="sr-only" />
                                        </FormControl>
                                        <Label htmlFor={type.value} className={`flex flex-col items-center justify-center rounded-md border-2 p-4 font-normal cursor-pointer hover:bg-accent/50 hover:text-accent-foreground ${field.value === type.value ? 'border-primary bg-primary/5' : ''}`}>
                                            <span className="font-semibold text-center">{type.label}</span>
                                            <span className="text-xs text-center text-muted-foreground mt-1">{type.description}</span>
                                        </Label>
                                    </FormItem>
                                ))}
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="space-y-4">
                  <FormLabel className="text-lg font-semibold">2. Descreva seu grande alvo</FormLabel>
                  <FormField
                  control={form.control}
                  name="target"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel>Seu Alvo Estupidamente Alto</FormLabel>
                      <FormControl>
                          <Textarea
                          placeholder="Ex: Correr uma maratona, ler a Bíblia inteira, ser fluente em inglês..."
                          className="resize-none"
                          rows={2}
                          {...field}
                          />
                      </FormControl>
                      <FormDescription>
                          Este é o seu objetivo grandioso. Sonhe alto!
                      </FormDescription>
                      <FormMessage />
                      </FormItem>
                  )}
                  />
                  
                  {watchedGoalType === 'time' && (
                      <FormField
                          control={form.control}
                          name="durationDays"
                          render={({ field }) => (
                              <FormItem>
                              <FormLabel>Duração da Meta (em dias)</FormLabel>
                              <FormControl>
                                  <Input type="number" placeholder="Ex: 30" {...field} disabled={isEditing} />
                              </FormControl>
                              <FormDescription>Por quantos dias você se compromete a fazer o check-in?</FormDescription>
                              <FormMessage />
                              </FormItem>
                          )}
                      />
                  )}
                  
                  {watchedGoalType === 'target' && (
                      <div className="space-y-6 p-4 border rounded-lg bg-muted/50">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                              <FormField
                                  control={form.control}
                                  name="targetValue"
                                  render={({ field }) => (
                                      <FormItem>
                                      <FormLabel>Alvo Total</FormLabel>
                                      <FormControl>
                                          <Input type="number" placeholder="Ex: 200" {...field} disabled={isEditing} />
                                      </FormControl>
                                      <FormDescription>Qual o número final a ser alcançado?</FormDescription>
                                      <FormMessage />
                                      </FormItem>
                                  )}
                              />
                               <FormField
                                  control={form.control}
                                  name="targetUnit"
                                  render={({ field }) => (
                                      <FormItem>
                                      <FormLabel>Unidade</FormLabel>
                                      <FormControl>
                                          <Input placeholder="Ex: páginas, km, R$" {...field} disabled={isEditing} />
                                      </FormControl>
                                      <FormDescription>O que você está contando?</FormDescription>
                                      <FormMessage />
                                      </FormItem>
                                  )}
                              />
                          </div>
                          <FormField
                              control={form.control}
                              name="incrementValue"
                              render={({ field }) => (
                                  <FormItem>
                                  <FormLabel>Incremento por Check-in</FormLabel>
                                  <FormControl>
                                      <Input type="number" placeholder="Ex: 2" {...field} />
                                  </FormControl>
                                  <FormDescription>Quanto você irá adicionar ao seu progresso a cada check-in?</FormDescription>
                                  <FormMessage />
                                  </FormItem>
                              )}
                          />
                      </div>
                  )}
                </div>

                <div className="space-y-4">
                    <FormLabel className="text-lg font-semibold">3. Como você vai chegar lá?</FormLabel>
                     <FormField
                        control={form.control}
                        name="currentMicroGoal"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Sua Micro Meta Repetitiva</FormLabel>
                            <FormControl>
                                <Input placeholder="Ex: Ler uma página de um livro..." {...field} />
                            </FormControl>
                            <FormDescription>
                                Qual é o menor passo possível que você pode dar para avançar hoje?
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>


                <div className="space-y-4">
                  <FormLabel className="text-lg font-semibold">4. Configure os detalhes finais</FormLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="frequency"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Frequência</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSaving}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione..." />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {FREQUENCY_OPTIONS.map(opt => (
                                      <SelectItem 
                                          key={opt.value} 
                                          value={opt.value}
                                          disabled={opt.pro && !isPremium}
                                      >
                                          <div className="flex items-center justify-between w-full">
                                              <span>{opt.label}</span>
                                              {opt.pro && !isPremium && (
                                                  <Star className="h-4 w-4 ml-2 text-accent" />
                                              )}
                                          </div>
                                      </SelectItem>
                                  ))}
                                </SelectContent>
                            </Select>
                            <FormDescription>
                                {!isPremium && 'Opções com ⭐ são exclusivas do M.E.T.A.S Premium.'}
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                      />
                      <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Categoria</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSaving}>
                              <FormControl>
                              <SelectTrigger>
                                  <SelectValue placeholder="Selecione..." />
                              </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                              {CATEGORIES.map(category => (
                                  <SelectItem key={category} value={category}>{category}</SelectItem>
                              ))}
                              </SelectContent>
                          </Select>
                          <FormDescription>
                              Área da vida da meta.
                          </FormDescription>
                          <FormMessage />
                          </FormItem>
                      )}
                      />
                  </div>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-2">
                <Button type="button" variant="ghost" onClick={onCancel} className="w-full sm:w-auto" disabled={isSaving}>
                Cancelar
                </Button>
                <Button type="submit" className="w-full text-lg py-6 sm:py-2 sm:h-10" disabled={isSaving || !form.formState.isValid}>
                  {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isSaving ? 'Salvando...' : (isEditing ? 'Salvar Alterações' : 'Salvar Meta')}
                </Button>
            </CardFooter>
            </form>
      </Form>
      )}
    </Card>
  );
}
