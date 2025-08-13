'use client';

import { useState, useEffect } from 'react';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/hooks/use-toast';

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding)
    .replace(/\-/g, "+")
    .replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export default function NotificationToggle() {
    const { pushSubscriptions, handleSavePushSubscription, handleDeletePushSubscription } = useAuth();
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isToggleDisabled, setIsToggleDisabled] = useState(true);
    const { toast } = useToast();
    const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

    useEffect(() => {
        if (typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window) {
            if (Notification.permission === 'denied') {
                setIsToggleDisabled(true);
                setIsSubscribed(false);
                return;
            }

            setIsToggleDisabled(false);
            navigator.serviceWorker.ready.then(reg => {
                reg.pushManager.getSubscription().then(sub => {
                    const isCurrentlySubscribed = sub && pushSubscriptions.some(s => s.endpoint === sub.endpoint);
                    setIsSubscribed(isCurrentlySubscribed);
                });
            });
        }
    }, [pushSubscriptions]);
    
    const subscribeUser = async (): Promise<boolean> => {
        try {
            if (!VAPID_PUBLIC_KEY || VAPID_PUBLIC_KEY === 'CHANGE_ME') {
                toast({
                    variant: 'destructive',
                    title: 'Configuração Incompleta',
                    description: 'O administrador do app precisa configurar as chaves de notificação (VAPID) para que essa função seja ativada.'
                });
                return false;
            }

            const permission = await Notification.requestPermission();
            if (permission !== 'granted') {
                toast({ variant: 'destructive', title: 'Permissão Negada', description: 'Você precisa permitir as notificações nas configurações do seu navegador.' });
                return false;
            }

            const reg = await navigator.serviceWorker.ready;
            const sub = await reg.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
            });

            return await handleSavePushSubscription(sub.toJSON());
        } catch (error) {
            console.error('Failed to subscribe the user: ', error);
            toast({ variant: 'destructive', title: 'Falha na Inscrição', description: 'Não foi possível habilitar as notificações.' });
            return false;
        }
    };
    
    const unsubscribeUser = async (): Promise<boolean> => {
        try {
            const reg = await navigator.serviceWorker.ready;
            const sub = await reg.pushManager.getSubscription();
            if (sub) {
                const endpoint = sub.endpoint;
                const unsubscribedSuccessfully = await sub.unsubscribe();
                if (unsubscribedSuccessfully) {
                    return await handleDeletePushSubscription(endpoint);
                } else {
                    throw new Error('Falha ao cancelar a inscrição da notificação.');
                }
            }
            return true;
        } catch (error) {
            console.error('Failed to unsubscribe the user: ', error);
            toast({ variant: 'destructive', title: 'Falha ao Desinscrever', description: 'Não foi possível desabilitar as notificações.' });
            return false;
        }
    };

    const handleToggleChange = async (checked: boolean) => {
        setIsToggleDisabled(true);
        let success = false;
        if (checked) {
            success = await subscribeUser();
        } else {
            success = await unsubscribeUser();
        }
        setIsSubscribed(checked ? success : !success);
        setIsToggleDisabled(Notification.permission === 'denied');
    };

    return (
        <div>
            <div className="flex items-center justify-between">
                <p className="font-medium text-card-foreground">Lembretes diários</p>
                <Switch 
                    checked={isSubscribed}
                    onCheckedChange={handleToggleChange}
                    disabled={isToggleDisabled}
                    aria-label="Ativar lembretes diários"
                />
            </div>
            <p className="text-sm text-muted-foreground mt-2">
                Receba uma notificação para não se esquecer de fazer o seu check-in.
            </p>
        </div>
    );
}
