import { withFormik } from 'formik';
import * as Yup from 'yup';
import { AuthCreators } from '@clue-garden/core';

import { translate as t } from '../../intl';

const getFirstName = (displayName) => {
  if (displayName.includes('/')) {
    return displayName.split('/')[0];
  } else {
    return displayName.split(' ').slice(0, -1).join(' ')
  }
}

const getLastName = (displayName) => {
  if (displayName.includes('/')) {
    return displayName.split('/')[1];
  } else {
    return displayName.split(' ').slice(-1).join(' ');
  }
}

const formDefinition = withFormik({
  mapPropsToValues: ({ user }) => ({
    firstName: getFirstName(user.displayName),
    lastName: getLastName(user.displayName),
    email: user.email,
    gender: user.gender,
    birthdate: user.birthdate && user.birthdate.toDate(),
    country: user.country,
    zipCode: user.zipCode,
    password: '',
    passwordRepeat: '',
  }),
  validationSchema: () => (
    Yup.object().shape({
      firstName: Yup.string()
        .required(t('Required field')),
      lastName: Yup.string()
        .required(t('Required field')),
      gender: Yup.string().nullable(),
      birthdate: Yup.string().nullable(),
      country: Yup.string()
        .required(t('Required field')),
      zipCode: Yup.string().nullable(),
      email: Yup.string()
        .email(t('Invalid email'))
        .required(t('Required field')),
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
    dispatch(AuthCreators.requestEditProfile(values));
  },
});

export default formDefinition;
