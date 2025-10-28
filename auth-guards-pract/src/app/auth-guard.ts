import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  



  const isLogin:boolean = Boolean(localStorage.getItem('isLogin') || false);

  if(isLogin){
    return true;
  }
  else {
    router.navigateByUrl('');
    return false;
  }
};

