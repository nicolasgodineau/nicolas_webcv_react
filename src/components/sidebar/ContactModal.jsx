import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Confetti from "react-dom-confetti";
import { useTranslation } from "react-i18next";
import theme from "../../theme";
import {
    Button,
    Box,
    FormControl,
    IconButton,
    TextField,
    Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";

export default function ContactModal({ toggleContent, dimensions }) {
    const [isConfettiActive, setConfettiActive] = useState(false);
    const [isFormSubmitted, setIsFormSubmitted] = useState(false);
    const [sendError, setSendError] = useState(false);

    const { t } = useTranslation();

    const handleClick = () => {
        toggleContent();
    };

    const {
        handleSubmit,
        control,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();

    const showSuccess = () => {
        setIsFormSubmitted(true); // Met à jour l'état pour indiquer que le formulaire a été soumis
        reset(); // Réinitialise les valeurs du formulaire à leurs valeurs par défaut
        setConfettiActive(true);

        // Réinitialiser l'animation après une courte durée
        setTimeout(() => {
            setConfettiActive(false);
            toggleContent(); // Fermer la modal
        }, 2000); // Durée en millisecondes de l'animation de confettis puis ferme la modale
    };

    const onSubmit = async ({ website, ...data }) => {
        setSendError(false);

        // Champ piège (honeypot) : rempli uniquement par les robots, on simule un succès sans envoyer
        if (website) {
            showSuccess();
            return;
        }

        try {
            const response = await fetch(
                "https://public.herotofu.com/v1/9afc0bf0-2061-11ee-8025-97a9fb2f29da",
                {
                    method: "POST",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                },
            );
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            showSuccess();
        } catch (error) {
            console.error("error:", error);
            setSendError(true); // Conserve la saisie pour permettre un nouvel essai
        }
    };

    return (
        <FormControl
            sx={{
                width: dimensions.width,
                height: dimensions.height,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
            }}
            component="form"
            onSubmit={handleSubmit(onSubmit)}
        >
            {isFormSubmitted ? (
                <Typography
                    variant="body1"
                    color={theme.palette.accent}
                    sx={{ margin: "auto 0" }}
                >
                    {t("personalInformations.sendSucces")}
                </Typography>
            ) : (
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-evenly",
                        flexDirection: "column",
                        gap: 2,
                        [theme.breakpoints.down("md")]: {
                            height: "100%",
                        },
                    }}
                >
                    <Controller
                        name="name"
                        control={control}
                        defaultValue=""
                        rules={{ required: t("personalInformations.required") }}
                        render={({ field }) => (
                            <TextField
                                label={t("personalInformations.fromName")}
                                variant="filled"
                                fullWidth
                                margin="normal"
                                error={Boolean(errors.name)}
                                helperText={errors.name && errors.name.message}
                                {...field}
                                sx={{
                                    backgroundColor: theme.palette.grey[500],
                                    borderRadius: 5,
                                    "& .MuiInputBase-root": {
                                        borderRadius: 1,
                                    },
                                    "& .MuiInputBase-input": {
                                        borderRadius: 1,
                                    },
                                    "& .MuiFilledInput-root": {
                                        borderRadius: 1,
                                    },
                                    "& .MuiFilledInput-root:hover": {
                                        backgroundColor:
                                            theme.palette.grey[500],
                                        borderRadius: 5,
                                    },
                                    "& .MuiFilledInput-root.Mui-focused": {
                                        backgroundColor:
                                            theme.palette.grey[500],
                                        borderRadius: 5,
                                    },
                                    ".css-bgvhg1-MuiFormLabel-root-MuiInputLabel-root":
                                        {
                                            color: theme.palette.grey[900],
                                        },
                                }}
                            />
                        )}
                    />
                    <Controller
                        name="email"
                        control={control}
                        defaultValue=""
                        rules={{
                            required: t("personalInformations.required"),
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: t(
                                    "personalInformations.invalideEmail",
                                ),
                            },
                        }}
                        render={({ field }) => (
                            <TextField
                                label={t("personalInformations.email")}
                                variant="filled"
                                fullWidth
                                margin="normal"
                                error={Boolean(errors.email)}
                                helperText={
                                    errors.email && errors.email.message
                                }
                                {...field}
                                sx={{
                                    backgroundColor: theme.palette.grey[500],
                                    borderRadius: 5,
                                    "& .MuiInputBase-root": {
                                        borderRadius: 1,
                                    },
                                    "& .MuiInputBase-input": {
                                        borderRadius: 1,
                                    },
                                    "& .MuiFilledInput-root": {
                                        borderRadius: 1,
                                    },
                                    "& .MuiFilledInput-root:hover": {
                                        backgroundColor:
                                            theme.palette.grey[500],
                                        borderRadius: 5,
                                    },
                                    "& .MuiFilledInput-root.Mui-focused": {
                                        backgroundColor:
                                            theme.palette.grey[500],
                                        borderRadius: 5,
                                    },
                                    ".css-bgvhg1-MuiFormLabel-root-MuiInputLabel-root":
                                        {
                                            color: theme.palette.grey[900],
                                        },
                                }}
                            />
                        )}
                    />
                    <Controller
                        name="message"
                        control={control}
                        defaultValue=""
                        rules={{ required: t("personalInformations.required") }}
                        render={({ field }) => (
                            <TextField
                                label="Message"
                                variant="filled"
                                fullWidth
                                margin="normal"
                                multiline
                                rows={4}
                                error={Boolean(errors.message)}
                                helperText={
                                    errors.message && errors.message.message
                                }
                                {...field}
                                sx={{
                                    backgroundColor: theme.palette.grey[500],
                                    borderRadius: 5,
                                    "& .MuiInputBase-root": {
                                        borderRadius: 1,
                                    },
                                    "& .MuiInputBase-input": {
                                        borderRadius: 1,
                                    },
                                    "& .MuiFilledInput-root": {
                                        borderRadius: 1,
                                    },
                                    "& .MuiFilledInput-root:hover": {
                                        backgroundColor:
                                            theme.palette.grey[500],
                                        borderRadius: 5,
                                    },
                                    "& .MuiFilledInput-root.Mui-focused": {
                                        backgroundColor:
                                            theme.palette.grey[500],
                                        borderRadius: 5,
                                    },
                                    ".css-bgvhg1-MuiFormLabel-root-MuiInputLabel-root":
                                        {
                                            color: theme.palette.grey[900],
                                        },
                                }}
                            />
                        )}
                    />
                    <Controller
                        name="website"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <Box
                                component="input"
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                {...field}
                                sx={{
                                    position: "absolute",
                                    left: "-9999px",
                                    width: 1,
                                    height: 1,
                                    opacity: 0,
                                }}
                            />
                        )}
                    />
                    {sendError && (
                        <Typography
                            variant="body2"
                            color={theme.palette.danger}
                            role="alert"
                        >
                            {t("personalInformations.sendError")}
                        </Typography>
                    )}
                </Box>
            )}
            <Box
                component="div"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                }}
            >
                <IconButton
                    sx={{
                        padding: "12px 44px",
                        borderRadius: 5,
                        backgroundColor: theme.palette.danger,
                        border: `2px solid ${theme.palette.danger}`,
                        color: "black",
                        ":hover": {
                            cursor: "pointer",
                            color: theme.palette.danger,
                            backgroundColor: theme.palette.dangerTransparent,
                        },
                    }}
                    variant="text"
                    aria-label={t("a11y.close")}
                    onClick={handleClick}
                >
                    <CloseIcon />
                </IconButton>
                <Confetti active={isConfettiActive} />
                <IconButton
                    type="submit"
                    aria-label={t("a11y.send")}
                    disabled={isSubmitting || isFormSubmitted}
                    sx={{
                        padding: "12px 44px",
                        borderRadius: 5,
                        backgroundColor: theme.palette.accent,
                        border: `2px solid ${theme.palette.accent}`,
                        color: "black",
                        ":hover": {
                            cursor: "pointer",
                            color: theme.palette.accent,
                            backgroundColor: theme.palette.accentTransparent,
                        },
                    }}
                    variant="text"
                >
                    <SendIcon />
                </IconButton>
            </Box>
        </FormControl>
    );
}
