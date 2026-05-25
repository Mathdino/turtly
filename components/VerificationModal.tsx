import { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  isVisible: boolean;
  onClose: () => void;
  onComplete: (code: string) => Promise<void>;
}

export default function VerificationModal({
  isVisible,
  onClose,
  onComplete,
}: Props) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const canVerify = code.length === 6 && !loading;

  const handleVerify = async () => {
    if (!canVerify) return;
    setLoading(true);
    try {
      await onComplete(code);
    } finally {
      setLoading(false);
      setCode("");
    }
  };

  const handleClose = () => {
    setCode("");
    setLoading(false);
    onClose();
  };

  return (
    // Modal — visible/transparent are RN-specific props, use inline styles (AGENTS.md)
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View className="bg-white rounded-3xl p-6 mx-5">
          {/* Header */}
          <Text className="text-h3 font-poppins-bold text-neutral-primary text-center mb-2">
            Verificar E-mail
          </Text>
          <Text className="text-body-md font-poppins text-neutral-secondary text-center mb-6">
            Insira o código de 6 dígitos enviado para o seu e-mail.
          </Text>

          {/* Code Input */}
          <TextInput
            className="bg-neutral-surface border border-neutral-border rounded-2xl px-4 py-4 font-poppins text-neutral-primary text-center text-xl mb-6"
            placeholder="000000"
            placeholderTextColor="#9CA3AF"
            value={code}
            onChangeText={(text) => setCode(text.replace(/[^0-9]/g, ""))}
            keyboardType="number-pad"
            maxLength={6}
            autoFocus
          />

          {/* Verify Button */}
          <TouchableOpacity
            className="btn--primary w-full mb-3"
            onPress={handleVerify}
            disabled={!canVerify}
            activeOpacity={0.8}
            style={!canVerify ? styles.disabled : undefined}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="btn__label--primary">VERIFICAR</Text>
            )}
          </TouchableOpacity>

          {/* Cancel */}
          <TouchableOpacity
            className="btn--ghost w-full"
            onPress={handleClose}
            activeOpacity={0.8}
          >
            <Text className="text-body-lg font-poppins-semibold text-neutral-secondary">
              Cancelar
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
  },
  disabled: {
    opacity: 0.5,
  },
});
