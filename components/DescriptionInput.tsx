import { globalStyles } from "@/styles/globalStyles";
import { Text, TextInput, View } from "react-native";

interface DescriptionInputProps {
    form: {
        description: string;
    };
    setForm: (form: any) => void;
}

export default function DescriptionInput({ form, setForm }: DescriptionInputProps) {    
    return (
       <View>
            <Text style={globalStyles.inputLabel}>Descrição</Text>
            <TextInput 
                value={form.description}
                onChangeText={(text) => setForm({ ...form, description: text})}
                style={globalStyles.input} />
        </View>
    )
}
