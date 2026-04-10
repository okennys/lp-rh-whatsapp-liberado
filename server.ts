import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  console.log('--- SERVER STARTING ---');
  console.log('Environment Check:');
  console.log(`- NODE_ENV: ${process.env.NODE_ENV}`);
  console.log(`- RD_STATION_TOKEN exists: ${!!process.env.RD_STATION_MARKETING_TOKEN}`);
  
  const app = express();
  const PORT = 3000;

  console.log(`Starting server in ${process.env.NODE_ENV || 'development'} mode`);

  app.use(express.json());

  const apiRouter = express.Router();

  apiRouter.get('/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  apiRouter.post('/v1/leads', async (req, res) => {
    console.log('POST /api/v1/leads request received');
    const { nome, email, telefone, empresa, volume, source } = req.body;

    const rawToken = process.env.RD_STATION_MARKETING_TOKEN;
    const token = rawToken ? rawToken.trim() : null;

    if (!token) {
      console.error('ERRO: RD_STATION_MARKETING_TOKEN não configurado nos Secrets.');
      return res.status(500).json({ error: 'Configuração do servidor incompleta.' });
    }

    // Log de segurança para conferir o formato do token (mostra apenas início e fim)
    console.log(`Token detectado: ${token.substring(0, 4)}...${token.substring(token.length - 4)} (Tamanho: ${token.length})`);

    console.log('Tentando enviar lead para RD Station:', { nome, email, empresa });

    try {
      // Usando a API de Eventos v2 com api_key na URL
      // Este é o método mais moderno e seguro para enviar conversões via servidor
      const rdUrl = `https://api.rdstation.com.br/platform/events?api_key=${token}`;
      
      const payload = {
        event_type: "CONVERSION",
        event_family: "CDP",
        payload: {
          conversion_identifier: "demonstracao-liberado-rh-inbound",
          email: email,
          name: nome || "",
          personal_phone: telefone || "",
          mobile_phone: telefone || "",
          company_name: empresa || "",
          cf_volume_contratacoes: volume || "Não informado",
          traffic_source: "LP RH IBOUND FORMS",
          tags: ["LP-RH-INBOUND", "Demonstração"]
        }
      };

      const response = await fetch(rdUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Erro RD Station (Status ${response.status}):`, errorText);
        
        let details;
        try {
          details = JSON.parse(errorText);
        } catch (e) {
          details = errorText;
        }

        return res.status(response.status).json({ 
          error: 'Erro no RD Station', 
          details: details 
        });
      }

      console.log('Lead enviado com sucesso para o RD Station (v1.3)!');
      res.json({ success: true });
    } catch (error) {
      console.error('Server Error:', error);
      res.status(500).json({ error: 'Erro interno do servidor.' });
    }
  });

  app.use('/api', apiRouter);

  app.use('/api/*', (req, res) => {
    console.log(`API 404: ${req.method} ${req.originalUrl}`);
    res.status(404).json({ error: 'API Route Not Found', method: req.method, path: req.originalUrl });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
