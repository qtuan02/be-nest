import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  apiPrefix: process.env.API_PREFIX || 'api',
  appName: process.env.APP_NAME || 'be-nest',
  appVersion: process.env.APP_VERSION || '1.0.0',
}));
