import { StackActions, NavigationActions } from 'react-navigation';

let _navigator;

function setTopLevelNavigator(navigatorRef) {
  _navigator = navigatorRef;
}

function navigate(routeName, params) {
  _navigator.dispatch(
    NavigationActions.navigate({
      routeName,
      params,
    })
  );
}

function resetStack(routeName, params) {
  const resetAction = StackActions.reset({
    index: 0,
    actions: [NavigationActions.navigate({ routeName, params })],
  });
  _navigator.dispatch(resetAction);
}

function goBack() {
  _navigator.dispatch(
    NavigationActions.back()
  );
}

export default {
  goBack,
  navigate,
  setTopLevelNavigator,
  resetStack,
};
