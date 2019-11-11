import { withFormik } from 'formik';
import * as Yup from 'yup';
import { AuthCreators } from '@clue-garden/core';

import { translate as t } from '../../intl';

const formDefinition = withFormik({
  mapPropsToValues: () => ({
    firstName: '',
    lastName: '',
    email: '',
    interest: '',
    password: '',
    passwordRepeat: '',
  }),
  validationSchema: () => (
    Yup.object().shape({
      firstName: Yup.string()
        .required(t('Required field')),
      lastName: Yup.string()
        .required(t('Required field')),
      email: Yup.string()
        .email(t('Invalid email'))
        .required(t('Required field')),
      birthdate: Yup.string()
        .required(t('Required field')),
      password: Yup.string()
        .required(t('Required field')),
      passwordRepeat: Yup.string()
        .oneOf([Yup.ref('password')], t('Passwords must match'))
    })
  ),
  handleSubmit: (values, { props: { dispatch } }) => {
    dispatch(AuthCreators.requestSignup(values));
  },
});

export default formDefinition;
