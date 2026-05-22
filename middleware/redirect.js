export default function ({ route, redirect }) {
    if (route.path === '/shotgunTab') {
      // Redirect to the component with tabs
      return redirect('/teetimes');
    }
  }