import { withFormik } from 'formik';
import * as Yup from 'yup';

import { translate as t } from '../../intl';

const formDefinition = withFormik({
  mapPropsToValues: () => ({
    email: '',
    password: '',
  }),
  validationSchema: () => (
    Yup.object().shape({
      email: Yup.string()
        .email(t('Invalid email'))
        .required(t('Required field')),
      password: Yup.string()
        .required(t('Required field')),
    })
  ),
  handleSubmit: (values, { props: { onPressEmail } }) => {
    onPressEmail(values)
  },
});

export default formDefinition;
