import * as React from "react"
import {
    Frame,
    Color,
    transform,
    useTransform,
    useMotionValue,
    motionValue,
    MotionValue,
} from "framer"
import { Icon_Search, Icon_Search_Glyph as Glyph } from "./canvas"

const textStyle: React.CSSProperties = {
    fontFamily: "Gotham SSm",
    fontSize: "16px",
    lineHeight: "24px",
    background: null,
}

const titleStyle: React.CSSProperties = {
    ...textStyle,
    fontWeight: 500,
    color: "#0A0A0A",
    letterSpacing: -0.25,
}

const largeTitleStyle: React.CSSProperties = {
    fontFamily: "Gotham SSm",
    fontSize: "32px",
    lineHeight: "40px",
    fontWeight: 700,
    color: "#0A0A0A",
}

const actionStyle: React.CSSProperties = {
    ...textStyle,
    textAlign: "right",
    fontWeight: "normal",
    color: "#EE0000",
    letterSpacing: -0.33,
}

const promptStyle: React.CSSProperties = {
    ...textStyle,
    fontWeight: "normal",
    color: "rgba( 0, 0, 0, 0.5 )",
    lineHeight: null,
    letterSpacing: -0.33,
}

export function TopBar(props) {
    const { width, height, contentOffsetY = useMotionValue(0) } = props

    const offsetLimit = -70
    const [pastLimit, setPastLimit] = React.useState(
        contentOffsetY.get() < offsetLimit
    )
    React.useEffect(
        () =>
            contentOffsetY.onChange(offset =>
                setPastLimit(offset < offsetLimit)
            ),
        [contentOffsetY]
    )

    const barHeight = useTransform(
        contentOffsetY,
        [0, -104, -104],
        [192, 88, 88],
        {
            clamp: false,
        }
    )
    const searchHeight = useTransform(contentOffsetY, [0, -36], [36, 0])
    const promptOpacity = useTransform(contentOffsetY, [0, -8], [1, 0])
    const titleY = useTransform(contentOffsetY, [0, -36], [0, 36])

    return (
        <Frame
            width={width}
            height={barHeight}
            style={{
                borderBottom: ".5px solid #DDD",
                WebkitBackdropFilter: "blur(10px)",
            }}
            background={Color({ r: 249, g: 249, b: 249, a: 0.82 })}
        >
            <Frame
                name="largeTitle"
                left={16}
                height={40}
                bottom={61}
                style={largeTitleStyle}
                background={null}
                y={titleY}
                visible={!pastLimit}
            >
                <span>{props.title}</span>
            </Frame>
            <Frame
                name="mask"
                width="100%"
                height={88}
                background={
                    pastLimit ? null : Color({ r: 249, g: 249, b: 249 })
                }
            />
            <Icon_Search
                width={30}
                top={52}
                left={11}
                opacity={0}
                animate={pastLimit ? { opacity: 1 } : { opacity: 0 }}
            />
            <Frame
                name="title"
                height={24}
                top={54}
                center="x"
                style={titleStyle}
                opacity={0}
                animate={pastLimit ? { opacity: 1 } : { opacity: 0 }}
            >
                {props.title}
            </Frame>
            <Frame
                name="action"
                height={24}
                top={54}
                right={16}
                style={actionStyle}
            >
                <span>{props.action}</span>
            </Frame>
            <Frame
                name="searchField"
                height={searchHeight}
                bottom={10}
                left={16}
                right={16}
                borderRadius={10}
                background={Color({ r: 0, g: 0, b: 0, a: 0.06 })}
            >
                <Frame
                    name="prompt"
                    size="100%"
                    background={null}
                    style={promptStyle}
                    opacity={promptOpacity}
                >
                    <div
                        style={{
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "start",
                        }}
                    >
                        <div
                            style={{
                                width: "23px",
                                height: "24px",
                                marginLeft: "7px",
                            }}
                        >
                            <Glyph />
                        </div>
                        {props.searchPrompt}
                    </div>
                </Frame>
            </Frame>
        </Frame>
    )
}

TopBar.defaultProps = {
    width: 375,
    height: 192,
    title: "Photos",
    action: "Select",
    searchPrompt: "Keyword, Camera, Lens…",
}
