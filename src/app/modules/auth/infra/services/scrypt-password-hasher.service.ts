import { Injectable } from '@nestjs/common';
import { randomBytes, scrypt, timingSafeEqual } from 'crypto';
import { promisify } from 'util';
import { PasswordHasher } from '../../domain/interfaces/password-hasher.interface';

const scryptAsync = promisify(scrypt);

@Injectable()
export class ScryptPasswordHasherService implements PasswordHasher {
  async hash(value: string): Promise<string> {
    const salt = randomBytes(16).toString('hex');
    const derivedKey = (await scryptAsync(value, salt, 64)) as Buffer;

    return `${salt}:${derivedKey.toString('hex')}`;
  }

  async compare(value: string, hash: string): Promise<boolean> {
    const [salt, storedDerivedKey] = hash.split(':');

    if (!salt || !storedDerivedKey) {
      return false;
    }

    const derivedKeyBuffer = (await scryptAsync(value, salt, 64)) as Buffer;
    const storedDerivedKeyBuffer = Buffer.from(storedDerivedKey, 'hex');

    if (derivedKeyBuffer.length !== storedDerivedKeyBuffer.length) {
      return false;
    }

    return timingSafeEqual(derivedKeyBuffer, storedDerivedKeyBuffer);
  }
}
