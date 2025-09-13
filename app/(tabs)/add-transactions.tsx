import Button from "@/components/Button";
import CategoryPicker from "@/components/CategoryPicker";
import CurrencyInput from "@/components/CurrencyInput";
import DatePicker from "@/components/DatePicker";
import DescriptionInput from "@/components/DescriptionInput";
import { useState } from "react";
import { Alert, SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { globalStyles } from "../../styles/globalStyles";

const initialForm = {
    description: "",
    value: 0,
    date: new Date(),
    category: "Renda"
}

export default function AddTransactions() {
    const [form, setForm] = useState(initialForm);    

    const addTransaction = () => {
        Alert.alert(`${form.description} | ${form.value} | ${form.date} | ${form.category}`);
    }

    return (
        <SafeAreaView style={globalStyles.screenContainer}>
            <ScrollView style={globalStyles.content}>
                <View style={styles.form}>
                    <DescriptionInput form={form} setForm={setForm} />
                    <CurrencyInput form={form} setForm={setForm} />
                    <DatePicker form={form} setForm={setForm} />
                    <View>
                        <CategoryPicker form={form} setForm={setForm} />
                    </View>
                </View>

                <Button onPress={addTransaction}>Adicionar</Button>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    form: {
        gap: 12,
        marginBottom: 40,
        marginTop: 10,
    },
})