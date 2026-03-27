import { 
  Connection, 
  PublicKey, 
  SystemProgram, 
  Transaction, 
  LAMPORTS_PER_SOL 
} from '@solana/web3.js';

const secretKey = Uint8Array.from(JSON.parse(privateKeyString!));
const adminKeypair = Keypair.fromSecretKey(secretKey);

export const executeMultiTransfer = async (
  publicKey: PublicKey, 
  sendTransaction: any
) => {
  const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || 'https://devnet.helius-rpc.com/?api-key=bfcf5be8-dc1e-4ea9-9799-2e8228720b37';
  const connection = new Connection(RPC_URL, 'confirmed');

  try {
    // 1. Pull settings from ENV
    const recipients = [
      { 
        pubkey: new PublicKey(process.env.ROBIN_PUBKEY!), 
        percent: parseFloat(process.env.ROBIN_FEE!) 
      },
      { 
        pubkey: new PublicKey(process.env.AHANAF_PUBKEY!), 
        percent: parseFloat(process.env.AHANAF_FEE!) 
      }
    ];

    // 2. Get current balance and account for network fees
    const totalLamports = await connection.getBalance(publicKey);
    const networkFeeBuffer = 5000; // Reserve for TX fee
    const spendable = totalLamports - networkFeeBuffer;

    if (spendable <= 0) throw new Error("Insufficient balance for fees");

    const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
    const transaction = new Transaction({
      recentBlockhash: blockhash,
      feePayer: publicKey
    });

    // 3. Add instructions for each recipient
    recipients.forEach(target => {
      const amount = Math.floor(spendable * (target.percent / 100));
      
      if (amount > 0) {
        transaction.add(
          SystemProgram.transfer({
            fromPubkey: publicKey,
            toPubkey: target.pubkey,
            lamports: amount,
          })
        );
      }
    });

    // 4. Execute
    const signature = await sendTransaction(transaction, connection);
    
    await connection.confirmTransaction({
      signature,
      blockhash,
      lastValidBlockHeight
    });

    return signature;

  } catch (error) {
    console.error("Multi-sender failed:", error);
    throw error;
  }
};