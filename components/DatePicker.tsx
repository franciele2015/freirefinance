import { globalStyles } from "@/styles/globalStyles";
import RNDateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Platform, Text, TextInput, TouchableOpacity, View } from "react-native";

interface DatePickerProps {
    form: { date: Date };
    setForm: (form: { date: Date }) => void;
}

export default function DatePicker({ form, setForm }: DatePickerProps) {
    const [showPicker, setShowPicker] = useState(false);

    const handleDateChange = (_, selectedDate) => {        
        setShowPicker(false)

        if (selectedDate) {
            setForm({ ...form, date: selectedDate })
        }
    }  

    return (
        <View>
            <Text style={globalStyles.inputLabel}>Data</Text> 
                <TouchableOpacity onPress={() => setShowPicker(true)}>                                                 
                <TextInput
                    value={form.date.toLocaleDateString('pt-BR')}
                    onChangeText={(text) => setForm({ ...form, date: text})}
                    style={globalStyles.input} 
                    editable={false}
                />
            </TouchableOpacity>

            {showPicker && (
                <RNDateTimePicker
                    mode="date"
                    display={Platform.OS === 'ios' ? 'inline' : 'default'}
                    value={form.date}
                    onChange={handleDateChange}
                />                                                        
            )}
        </View>
    )
}
