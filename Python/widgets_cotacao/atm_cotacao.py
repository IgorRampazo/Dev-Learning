import requests
from tkinter import *
from datetime import datetime
import time

def atualizar_cotacao():
    try:
        # Faz a requisição da cotação
        req = requests.get('https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL')
        req_dir = req.json()
        cot_usd = float(req_dir['USDBRL']['bid'])
        cot_eur = float(req_dir['EURBRL']['bid'])
        cot_btc = float(req_dir['BTCBRL']['bid'])

        # Atualiza o texto com as novas cotações
        cotacoes_texto = (f'Cotação Atualizada em: {datetime.now().strftime("%d/%m/%Y %H:%M:%S")}\n'
                          f'Dólar: R${cot_usd:.2f}\n'
                          f'Euro: R${cot_eur:.2f}\n'
                          f'BTC: R${cot_btc:.2f}')
        label_cotacoes.config(text=cotacoes_texto)

    except Exception as e:
        label_cotacoes.config(text="Erro ao atualizar cotações")

    # Atualiza a cada 60 segundos
    root.after(60000, atualizar_cotacao)

# Configura a janela principal
root = Tk()
root.geometry('350x150')
root.title('Cotação Atualizada')
root.configure(bg='black')

# Remover bordas da janela
root.overrideredirect(True)

# Texto para as cotações
label_cotacoes = Label(root, text="", font=("Arial", 12), fg="white", bg="black", justify="left")
label_cotacoes.pack(expand=True)

# Posiciona a janela no canto superior direito da tela
root.geometry(f'+{root.winfo_screenwidth() - 260}+10')

# Inicia a primeira atualização de cotação
atualizar_cotacao()

# Executa a interface
root.mainloop()