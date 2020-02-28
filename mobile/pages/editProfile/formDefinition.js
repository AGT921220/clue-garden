import { withFormik } from 'formik';
import * as Yup from 'yup';
import { AuthCreators } from '@clue-garden/core';

import { translate as t } from '../../intl';

const formDefinition = withFormik({
  mapPropsToValues: ({ user }) => ({
    displayName: user.displayName,
    email: user.email,
    gender: user.gender,
    interest: user.interest,
    birthdate: user.birthdate && user.birthdate.toDate(),
    country: user.country,
    zipCode: user.zipCode,
    password: '',
    passwordRepeat: '',
  }),
  validationSchema: () => (
    Yup.object().shape({
      displayName: Yup.string()
        .required(t('Required field')),
      gender: Yup.string()
        .required(t('Required field')),
      country: Yup.string()
        .required(t('Required field')),
      zipCode: Yup.string()
        .required(t('Required field')),
      email: Yup.string()
        .email(t('Invalid email'))
        .required(t('Required field')),
      interest: Yup.string(),
      password: Yup.string().nullable(),
      passwordRepeat: Yup.string()
        .nullable()
        .when('password', {
          is: password => !!password,
          then: Yup.string()
            .oneOf([Yup.ref('password')], t('Passwords must match'))
            .required(t('Required field')),
      })
    })
  ),
  handleSubmit: (values, { props: { dispatch } }) => {
    debugger
    dispatch(AuthCreators.requestEditProfile(values));
  },
});

export default formDefinition;
