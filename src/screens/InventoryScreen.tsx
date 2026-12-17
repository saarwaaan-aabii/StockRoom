import { FlatList, Text, View } from 'react-native';
import type { Equipment } from '../models/equipment';
import { s } from '../theme';
import EquipmentRow from '../components/EquipmentRow';

type Props = { items: Equipment[]; onOpen: (item: Equipment) => void };
export default function InventoryScreen({ items, onOpen }: Props) {
  return <View style={s.fill}>
    <View style={s.page}>
      <Text style={s.heading}>Inventory</Text>
      <Text style={s.badge}>{items.length} RECORDS   /   {items.filter(i => i.available).length} AVAILABLE</Text>
    </View>
    <FlatList
      data={items}
      style={s.fill}
      contentContainerStyle={s.page}
      // TODO EXAM.1.1 Render items with FlatList and EquipmentRow.
      renderItem={({ item }) => (
        <EquipmentRow
          item={item}
          showChevron
          // TODO EXAM.1.3 Open the pressed record via onOpen.
          onPress={() => onOpen(item)}
        />
      )}
      // TODO EXAM.1.2 Supply stable keys.
      keyExtractor={(item) => item.id}
      // TODO EXAM.1.4 Provide an empty message.
      ListEmptyComponent={<Text style={s.muted}>No equipment recorded yet.</Text>}
    />
  </View>;
}
