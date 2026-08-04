import {
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';

export class AddressNotFoundException extends NotFoundException {
  constructor() {
    super({
      success: false,
      message: 'Address not found.',
    });
  }
}

export class AddressAccessDeniedException extends ForbiddenException {
  constructor() {
    super({
      success: false,
      message: 'You are not allowed to access this address.',
    });
  }
}