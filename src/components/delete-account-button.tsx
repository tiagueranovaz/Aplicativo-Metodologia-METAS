
'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogDescription,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Loader2, Trash2 } from 'lucide-react';

export default function DeleteAccountButton() {
  const { handleDeleteAccount, user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isFirstAlertOpen, setIsFirstAlertOpen] = useState(false);
  const [isSecondDialogOpen, setIsSecondDialogOpen] = useState(false);
  const [isThirdAlertOpen, setIsThirdAlertOpen] = useState(false);
  const [confirmationText, setConfirmationText] = useState('');

  const handleInitialDeleteClick = () => {
    setIsFirstAlertOpen(false);
    setIsSecondDialogOpen(true);
  };

  const handleSecondDialogConfirm = () => {
    if (confirmationText === 'EXCLUIR') {
        setIsSecondDialogOpen(false);
        setIsThirdAlertOpen(true);
    }
  }

  const handleFinalDelete = async () => {
    setIsLoading(true);
    await handleDeleteAccount();
    // No need to set loading to false, as the user will be logged out and redirected.
  };
  
  // This component should not render anything for anonymous users,
  // as the logic is handled on the profile page itself.
  if (user?.isAnonymous) {
      return null;
  }

  return (
    <>
      <AlertDialog open={isFirstAlertOpen} onOpenChange={setIsFirstAlertOpen}>
        <AlertDialogTrigger asChild>
          <Button variant="destructive" className="w-full">
            <Trash2 className="mr-2 h-4 w-4" />
            Excluir Minha Conta
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza absoluta?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação é <span className="font-bold text-destructive">permanente</span>. Todos os seus dados, incluindo metas, progresso, pontos, conquistas e produtos comprados, serão excluídos para sempre.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleInitialDeleteClick}>
              Eu entendo, quero prosseguir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={isSecondDialogOpen} onOpenChange={setIsSecondDialogOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Confirmação Adicional</DialogTitle>
                <DialogDescription>
                    Para confirmar, por favor, digite a palavra <strong className="text-foreground">EXCLUIR</strong> no campo abaixo.
                </DialogDescription>
            </DialogHeader>
            <div className="py-4">
                <Label htmlFor="confirmation">Digite "EXCLUIR"</Label>
                <Input
                    id="confirmation"
                    value={confirmationText}
                    onChange={(e) => setConfirmationText(e.target.value)}
                />
            </div>
            <DialogFooter>
                 <Button variant="outline" onClick={() => setIsSecondDialogOpen(false)}>Cancelar</Button>
                 <Button
                    variant="destructive"
                    onClick={handleSecondDialogConfirm}
                    disabled={confirmationText !== 'EXCLUIR'}
                 >
                    Confirmar Exclusão
                 </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={isThirdAlertOpen} onOpenChange={setIsThirdAlertOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Último Aviso</AlertDialogTitle>
                <AlertDialogDescription>
                    Esta é sua última chance. Ao clicar em "Excluir Definitivamente", sua conta será removida e não poderá ser recuperada.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                 <AlertDialogCancel disabled={isLoading}>Não, quero manter minha conta</AlertDialogCancel>
                 <AlertDialogAction
                    onClick={handleFinalDelete}
                    disabled={isLoading}
                    className="bg-destructive hover:bg-destructive/90"
                 >
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Excluir Definitivamente
                 </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
