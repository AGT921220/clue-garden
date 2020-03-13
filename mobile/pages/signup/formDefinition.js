import { withFormik } from 'formik';
import * as Yup from 'yup';
import { AuthCreators } from '@clue-garden/core';

import { translate as t } from '../../intl';

const formDefinition = withFormik({
  mapPropsToValues: () => ({
    displayName: '',
    email: '',
    gender: '',
    interest: '',
    birthdate: undefined,
    country: '',
    zipCode: '',
    password: '',
    passwordRepeat: '',
  }),
  validationSchema: () => (
    Yup.object().shape({
      displayName: Yup.string()
        .required(t('Required field')),
      gender: Yup.string()
        .required(t('Required field')),
      birthdate: Yup.string()
        .required(t('Required field')),
      country: Yup.string()
        .required(t('Required field')),
      zipCode: Yup.string()
        .required(t('Required field')),
      email: Yup.string()
        .email(t('Invalid email'))
        .required(t('Required field')),
      interest: Yup.string(),
      password: Yup.string()
        .required(t('Required field')),
      passwordRepeat: Yup.string()
        .oneOf([Yup.ref('password')], t('Passwords must match'))
        .required(t('Required field')),
    })
  ),
  handleSubmit: (values, { props: { dispatch } }) => {
    dispatch(AuthCreators.requestSignup(values));
  },
});

export default formDefinition;
