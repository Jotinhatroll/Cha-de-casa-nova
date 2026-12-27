# Chá de casa nova

O convidado clica em **Já comprei**, informa o nome e confirma. O site sincroniza as telas pelo Firestore. A confirmação é uma declaração do convidado. Não há verificação de pagamento nas lojas ou no banco. O Pix continua com o aviso pelo WhatsApp.

## Ativação no Firebase

Use um projeto separado para o convite, no plano Spark. As regras deste repositório substituem as regras do banco padrão e só devem ser publicadas no projeto dedicado.

1. No console do Firebase, crie o projeto e o banco Cloud Firestore padrão em modo de produção. Publique o conteúdo de [firestore.rules](firestore.rules) na aba Regras do Firestore.
2. Em Authentication, habilite e-mail e senha. Crie uma conta para cada administrador e copie o UID de cada uma.
3. Pelo console do Firestore, crie um documento na coleção `noivos` com o UID exato como ID e um campo `ativo` booleano igual a true. A existência do documento concede acesso. Para revogar, exclua o documento e desative a conta.
4. Registre um app Web nas configurações do projeto. Copie os campos públicos apiKey, projectId, appId e authDomain para [firebase-config.json](firebase-config.json) como JSON. Nunca inclua senhas, tokens ou credenciais de serviço. Enquanto esse arquivo estiver vazio (`{}`), o convite oferece a confirmação pelo WhatsApp e oculta o painel.
5. Publique os arquivos na mesma pasta do convite. Em duas abas, confirme um item de teste e use **Painel dos noivos → Desfazer** para restaurá-lo.

## Operação

Os IDs g01 a g56 são permanentes. Ao ampliar o catálogo, atualize também a faixa nas regras. A coleção pública `escolhidos` guarda o horário e o ID. A coleção restrita `compras` guarda o nome e o horário. As duas gravações são atômicas. Apenas os noivos autorizados podem ler os nomes e desfazer. O painel sai da conta ao fechar.

Qualquer visitante pode confirmar presentes disponíveis, inclusive por engano. Não há validação de identidade do convidado. Em caso de abuso, considere exigir autenticação dos convidados. Exclua os dados pessoais quando deixarem de ser necessários.

Para registrar presentes recebidos por fora, marque o nome correspondente em [recebidos.json](recebidos.json) como `true` e publique. Volte para `false` para desfazer a marcação manual. Essa lista é pública e não deve conter dados de convidados. Um item marcado manualmente permanece oculto mesmo após desfazer a confirmação no painel.
