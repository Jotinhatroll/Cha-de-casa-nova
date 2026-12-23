# Cha-de-casa-nova

## Atualizar os presentes

O botão **Já comprei** mostra o presente escolhido. Ao tocar em **Avisar pelo WhatsApp**, o convidado abre uma mensagem pronta e precisa enviá-la. Abrir a mensagem não retira o produto da lista.

1. Depois de conferir o Pix no banco ou receber a confirmação da compra na loja, abra o arquivo [recebidos.json](recebidos.json) no GitHub na versão publicada e clique no lápis.
2. Procure o nome do presente e troque apenas o valor `false` por `true`, sem aspas. Para devolver o item à lista, volte para `false`. Mantenha as vírgulas e os nomes intactos.
3. Salve em **Commit changes** e aguarde a publicação. O site consulta esse arquivo ao abrir, ao voltar à aba e a cada minuto com a aba visível. A hospedagem pode levar mais tempo para atualizar o cache.

Os números permanecem fixos. Categorias vazias somem. Se mudar o nome de um produto em script.js, atualize também a chave correspondente no JSON. Mantenha os nomes únicos.

O arquivo é público. Não inclua dados dos convidados, valores ou comprovantes. O site não verifica pagamentos nem reserva produtos. Dois convidados ainda podem comprar o mesmo presente antes da atualização.
