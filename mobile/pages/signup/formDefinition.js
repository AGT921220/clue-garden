import { withFormik } from 'formik';
import * as Yup from 'yup';
import { AuthCreators } from '@clue-garden/core';

import { translate as t } from '../../intl';

const formDefinition = withFormik({
    mapPropsToValues: () => ({
        firstName: '',
        lastName: '',
        email: '',
        gender: '',
        birthdate: undefined,
        country: '',
        zipCode: '',
        password: '',
        passwordRepeat: '',
    }),
    validationSchema: () => (
        Yup.object().shape({
            firstName: Yup.string()
                .required(t('Required field')),
            // lastName: Yup.string()
            //   .required(t('Required field')),
            gender: Yup.string().nullable(),
            birthdate: Yup.string().required(t('Required field')),
            // country: Yup.string()
            //   .required(t('Required field')),
            zipCode: Yup.string().nullable(),
            email: Yup.string()
                .email(t('Invalid email'))
                .required(t('Required field')),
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
