import { useFormikContext } from 'formik';
import * as Yup from 'yup';
import { ScrollView, Switch, Text, View } from 'react-native';
import { AppForm, AppFormField, ErrorMessage, SubmitButton } from '../components/forms';
import CategoryPicker from '../components/CategoryPicker';
import type { Values } from '../models/equipment';
import { categories } from '../data/categories';
import { s } from '../theme';

export const schema = Yup.object({
  // TODO EXAM.4.1 Validate name and quantity.
  name: Yup.string().trim().required().min(3).max(80),
  quantity: Yup.string().matches(/^[1-9][0-9]{0,2}$/).required(),
  // TODO EXAM.4.2 Validate categoryId and description.
  categoryId: Yup.string().required().oneOf(categories.map(c => c.id)),
  description: Yup.string().max(300),
});

function Fields() {
  const { values, setFieldValue } = useFormikContext<Values>();
  return <>
    {/* TODO EXAM.4.3 Connect all text fields and the picker. */}
    <AppFormField name="name" label="Name" />
    <AppFormField name="quantity" label="Quantity" keyboardType="number-pad" />
    <CategoryPicker
      value={values.categoryId}
      onChange={(id) => void setFieldValue('categoryId', id)}
    />
    <AppFormField name="description" label="Description" />
    <View style={s.line}>
      <Text style={[s.bold, s.fill]}>Available</Text>
      {/* TODO EXAM.4.4 Control this switch from Formik. */}
      <Switch
        accessibilityLabel="Available"
        value={values.available}
        onValueChange={(available) => { void setFieldValue('available', available); }}
      />
    </View>
    {/* TODO EXAM.4.5 Show category errors, enable validated submission and wire onSave below. */}
    <ErrorMessage name="categoryId" />
    <SubmitButton />
  </>;
}

type Props = { initial: Values; onSave: (values: Values) => void };
export default function EquipmentEditScreen({ initial, onSave }: Props) {
  return <ScrollView keyboardShouldPersistTaps="handled">
    <AppForm initial={initial} schema={schema} onSubmit={onSave}>
      <Fields />
    </AppForm>
  </ScrollView>;
}
