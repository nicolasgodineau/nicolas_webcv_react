import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import theme from "../../theme";
import {
    ImageList,
    ImageListItem,
    Modal,
    IconButton,
    Typography,
    Container,
    useMediaQuery,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

// Images des projets, indexées par chemin (ex. "../../images/portfolio/mars/img_1.webp")
const images = import.meta.glob("../../images/portfolio/*/*.webp", {
    eager: true,
    import: "default",
});

// Composant de la galerie
export default function Gallery({ projet, dossier }) {
    const { t } = useTranslation();

    const isSmallScreen = useMediaQuery(theme.breakpoints.up("sm"));

    const [selectedImage, setSelectedImage] = useState(null);

    const handleImageClick = (image) => {
        setSelectedImage(image);
    };

    const handleCloseModal = (event, reason) => {
        if (reason === "backdropClick" || reason === "modalContentClick") {
            setSelectedImage(null);
        }
    };
    const handleCloseModalContent = () => {
        setSelectedImage(null);
    };

    return (
        <>
            <ImageList
                component="ul"
                cols={isSmallScreen ? 2 : 2}
                sx={{ overflow: "hidden" }}
            >
                {Array.from({ length: projet.img }, (_, index) => {
                    const delay = (index + 1) * 200;
                    const altParams = {
                        alt: t(`portfolio.projets.${dossier}.textAlt`),
                        n: index + 1,
                    };
                    const openImage = () =>
                        handleImageClick({
                            img: images[`../../images/portfolio/${dossier}/img_${index + 1}.webp`],
                            alt: t("a11y.imageAlt", altParams),
                        });

                    return (
                        <ImageListItem
                            component="li"
                            key={index}
                            role="button"
                            tabIndex={0}
                            aria-label={t("a11y.openImage", altParams)}
                            sx={{
                                cursor: "pointer",
                                margin: 0,
                                objectFit: "contain",
                            }}
                            onClick={openImage}
                            onKeyDown={(event) => {
                                // Ouvre l'image au clavier (Entrée ou Espace)
                                if (event.key === "Enter" || event.key === " ") {
                                    event.preventDefault();
                                    openImage();
                                }
                            }}
                            data-aos="fade-left"
                            data-aos-delay={delay}
                        >
                            <img
                                src={images[`../../images/portfolio/${dossier}/thumbnails_${index + 1}.webp`]}
                                alt={t("a11y.imageAlt", altParams)}
                                loading="lazy"
                                style={{
                                    height: "100%",
                                    objectFit: "contain",
                                }}
                            />
                        </ImageListItem>
                    );
                })}
            </ImageList>
            <Modal
                open={!!selectedImage}
                onClose={handleCloseModal}
                slotProps={{
                    backdrop: {
                        style: {
                            backdropFilter: "blur(20px)",
                        },
                    },
                }}
            >
                <Container
                    sx={{
                        height: "100vh",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "1vh",
                        backdropFilter: "blur(20px)",
                        overflow: "hidden",
                    }}
                    onClick={handleCloseModalContent}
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
                                backgroundColor:
                                    theme.palette.dangerTransparent,
                            },
                        }}
                        variant="text"
                        aria-label={t("a11y.close")}
                        onClick={handleCloseModalContent}
                    >
                        <CloseIcon />
                    </IconButton>
                    <img
                        src={selectedImage?.img}
                        alt={selectedImage?.alt}
                        style={{
                            maxHeight: "70vh",
                            maxWidth: "100%",
                        }}
                    />
                    <Typography
                        component="h4"
                        variant="h4"
                        sx={{
                            color: theme.palette.grey[100],
                            textTransform: "uppercase",
                        }}
                    >
                        {t(`portfolio.projets.${dossier}.title`)}
                    </Typography>
                </Container>
            </Modal>
        </>
    );
}
