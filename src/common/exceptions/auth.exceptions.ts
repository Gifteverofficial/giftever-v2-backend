import {
  BadRequestException,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';

export class InvalidCredentialsException extends UnauthorizedException {
  constructor() {
    super('Invalid email or password.');
  }
}

export class UserAlreadyExistsException extends ConflictException {
  constructor() {
    super('User with this email already exists.');
  }
}

export class UserNotVerifiedException extends UnauthorizedException {
  constructor() {
    super('User account is not verified.');
  }
}

export class InvalidRefreshTokenException extends UnauthorizedException {
  constructor() {
    super('Invalid or expired refresh token.');
  }
}

export class InvalidOtpException extends BadRequestException {
  constructor() {
    super('Invalid or expired OTP.');
  }
}